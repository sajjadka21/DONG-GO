import * as ort from 'onnxruntime-web';

export interface TinyAsrConfig {
  modelUrl: string;
  vocabUrl: string;
  onProgress?: (percent: number, statusText: string) => void;
}

export interface TranscribeResult {
  text: string;
  engine: 'tinyasr-offline' | 'web-speech-fallback';
  durationMs: number;
}

const CACHE_NAME = 'donggo-tinyasr-cache-v1';
const TARGET_SAMPLE_RATE = 16000;

export class TinyAsrEngine {
  private session: ort.InferenceSession | null = null;
  private vocab: string[] = [];
  private isLoaded = false;

  private mediaStream: MediaStream | null = null;
  private audioContext: AudioContext | null = null;
  private processor: ScriptProcessorNode | null = null;
  private audioChunks: Float32Array[] = [];
  private isRecording = false;

  private async fetchWithCache(
    url: string,
    onProgress?: (percent: number, statusText: string) => void
  ): Promise<ArrayBuffer> {
    try {
      if ('caches' in window) {
        const cache = await caches.open(CACHE_NAME);
        const cachedResponse = await cache.match(url);
        if (cachedResponse) {
          onProgress?.(100, 'مدل از حافظه آفلاین بارگذاری شد');
          return await cachedResponse.arrayBuffer();
        }
      }

      onProgress?.(5, 'در حال دانلود مدل آفلاین TinyASR...');
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`خطا در دانلود مدل: کد ${response.status}`);
      }

      const contentLength = Number(response.headers.get('Content-Length') || 0);
      const reader = response.body?.getReader();

      if (!reader || !contentLength) {
        const buffer = await response.arrayBuffer();
        if ('caches' in window) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(url, new Response(buffer.slice(0)));
        }
        onProgress?.(100, 'دانلود مدل تکمیل شد');
        return buffer;
      }

      const chunks: Uint8Array[] = [];
      let receivedLength = 0;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) {
          chunks.push(value);
          receivedLength += value.length;
          const pct = Math.min(99, Math.round((receivedLength / contentLength) * 100));
          onProgress?.(pct, `در حال دانلود مدل صوتی (${pct}٪)...`);
        }
      }

      const combined = new Uint8Array(receivedLength);
      let position = 0;
      for (const chunk of chunks) {
        combined.set(chunk, position);
        position += chunk.length;
      }

      if ('caches' in window) {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(url, new Response(combined.buffer.slice(0)));
      }

      onProgress?.(100, 'مدل با موفقیت ذخیره شد');
      return combined.buffer;
    } catch (error) {
      throw new Error(`خطا در دریافت یا کش کردن فایل مدل: ${(error as Error).message}`);
    }
  }

  public async init(config: TinyAsrConfig): Promise<void> {
    if (this.isLoaded && this.session) return;

    try {
      ort.env.wasm.numThreads = navigator.hardwareConcurrency
        ? Math.min(4, navigator.hardwareConcurrency)
        : 2;

      const modelBuffer = await this.fetchWithCache(config.modelUrl, config.onProgress);
      config.onProgress?.(100, 'در حال بارگذاری موتور صوتی در حافظه...');

      const vocabBuffer = await this.fetchWithCache(config.vocabUrl);
      const vocabText = new TextDecoder('utf-8').decode(vocabBuffer);
      const parsedVocab = JSON.parse(vocabText);
      this.vocab = Array.isArray(parsedVocab)
        ? parsedVocab
        : Object.keys(parsedVocab).sort((a, b) => parsedVocab[a] - parsedVocab[b]);

      this.session = await ort.InferenceSession.create(modelBuffer, {
        executionProviders: ['wasm'],
        graphOptimizationLevel: 'all',
      });

      this.isLoaded = true;
      config.onProgress?.(100, 'موتور صوت آفلاین آماده است');
    } catch (error) {
      this.isLoaded = false;
      throw new Error(`عدم موفقیت در راه‌اندازی TinyASR: ${(error as Error).message}`);
    }
  }

  public async startRecording(): Promise<void> {
    if (this.isRecording) return;

    try {
      this.audioChunks = [];
      this.mediaStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });

      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.audioContext = new AudioCtx();
      const source = this.audioContext.createMediaStreamSource(this.mediaStream);

      this.processor = this.audioContext.createScriptProcessor(4096, 1, 1);
      this.processor.onaudioprocess = (event) => {
        if (!this.isRecording) return;
        const inputData = event.inputBuffer.getChannelData(0);
        this.audioChunks.push(new Float32Array(inputData));
      };

      source.connect(this.processor);
      this.processor.connect(this.audioContext.destination);
      this.isRecording = true;
    } catch (error) {
      throw new Error(`دسترسی به میکروفون رد شد یا در دسترس نیست: ${(error as Error).message}`);
    }
  }

  public async stopAndTranscribe(): Promise<TranscribeResult> {
    const startTime = performance.now();

    if (!this.isRecording) {
      throw new Error('ضبط صدایی در حال انجام نیست.');
    }

    this.isRecording = false;
    const sourceSampleRate = this.audioContext?.sampleRate || 48000;

    this.processor?.disconnect();
    this.mediaStream?.getTracks().forEach((track) => track.stop());
    await this.audioContext?.close();

    const mergedPcm = this.mergeChunks(this.audioChunks);
    const pcm16k = this.resampleTo16k(mergedPcm, sourceSampleRate);

    if (!this.session || !this.isLoaded) {
      throw new Error('مدل TinyASR هنوز بارگذاری نشده است. ابتدا متد init() را صدا بزنید.');
    }

    try {
      const normalized = this.normalizeAudio(pcm16k);
      const inputName = this.session.inputNames[0];
      const inputTensor = new ort.Tensor('float32', normalized, [1, normalized.length]);

      const feeds: Record<string, ort.Tensor> = { [inputName]: inputTensor };
      const outputs = await this.session.run(feeds);

      const outputName = this.session.outputNames[0];
      const logitsTensor = outputs[outputName];

      const text = this.ctcGreedyDecode(
        logitsTensor.data as Float32Array,
        logitsTensor.dims as number[]
      );

      return {
        text: text.trim(),
        engine: 'tinyasr-offline',
        durationMs: Math.round(performance.now() - startTime),
      };
    } catch (error) {
      throw new Error(`خطا در پردازش صوتی TinyASR: ${(error as Error).message}`);
    }
  }

  public async clearCachedModel(): Promise<void> {
    if ('caches' in window) {
      await caches.delete(CACHE_NAME);
    }
    this.session = null;
    this.isLoaded = false;
  }

  private mergeChunks(chunks: Float32Array[]): Float32Array {
    const totalLength = chunks.reduce((acc, c) => acc + c.length, 0);
    const result = new Float32Array(totalLength);
    let offset = 0;
    for (const chunk of chunks) {
      result.set(chunk, offset);
      offset += chunk.length;
    }
    return result;
  }

  private resampleTo16k(buffer: Float32Array, sourceRate: number): Float32Array {
    if (sourceRate === TARGET_SAMPLE_RATE) return buffer;
    const ratio = sourceRate / TARGET_SAMPLE_RATE;
    const newLength = Math.round(buffer.length / ratio);
    const resampled = new Float32Array(newLength);

    for (let i = 0; i < newLength; i++) {
      const srcIndex = i * ratio;
      const lower = Math.floor(srcIndex);
      const upper = Math.min(lower + 1, buffer.length - 1);
      const weight = srcIndex - lower;
      resampled[i] = buffer[lower] * (1 - weight) + buffer[upper] * weight;
    }
    return resampled;
  }

  private normalizeAudio(pcm: Float32Array): Float32Array {
    if (pcm.length === 0) return pcm;
    let sum = 0;
    for (let i = 0; i < pcm.length; i++) sum += pcm[i];
    const mean = sum / pcm.length;

    let variance = 0;
    for (let i = 0; i < pcm.length; i++) {
      const diff = pcm[i] - mean;
      variance += diff * diff;
    }
    const std = Math.sqrt(variance / pcm.length) || 1;

    const out = new Float32Array(pcm.length);
    for (let i = 0; i < pcm.length; i++) {
      out[i] = (pcm[i] - mean) / std;
    }
    return out;
  }

  private ctcGreedyDecode(logits: Float32Array, dims: number[]): string {
    const timeSteps = dims.length === 3 ? dims[1] : dims[0];
    const vocabSize = dims.length === 3 ? dims[2] : dims[1];
    const blankId = 0;

    let prevToken = -1;
    const chars: string[] = [];

    for (let t = 0; t < timeSteps; t++) {
      let maxIdx = 0;
      let maxVal = -Infinity;
      const rowOffset = t * vocabSize;

      for (let v = 0; v < vocabSize; v++) {
        const val = logits[rowOffset + v];
        if (val > maxVal) {
          maxVal = val;
          maxIdx = v;
        }
      }

      if (maxIdx !== blankId && maxIdx !== prevToken) {
        const token = this.vocab[maxIdx] ?? '';
        chars.push(token === '|' ? ' ' : token);
      }
      prevToken = maxIdx;
    }

    return chars.join('').replace(/\s+/g, ' ').trim();
  }
}

export const tinyAsr = new TinyAsrEngine();
