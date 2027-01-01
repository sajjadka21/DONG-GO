import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  LayoutGrid,
  Users,
  CreditCard,
  ScanLine,
  SlidersHorizontal,
  MessagesSquare,
  Mic,
  MicOff,
  Plus,
  Trash2,
  Check,
  X,
  Eye,
  EyeOff,
  Lock,
  Palette,
  Copy,
  Download,
  Upload,
  RotateCcw,
  TrendingUp,
  TrendingDown,
  Wallet,
  PiggyBank,
  Calendar,
  Bell,
  Camera,
  UserPlus,
  FolderPlus,
  KeyRound,
  ShieldCheck,
  Loader2,
  Send,
  ExternalLink,
  Cloud,
  Pencil,
  AlertTriangle,
  FileSpreadsheet,
  Receipt,
  CheckCircle2,
  Menu,
  BookUser,
  Search,
  Building2,
  Phone,
  Sparkles,
  Trophy,
  Flame,
  ChevronRight,
  ChevronLeft,
  UserCircle2,
  LogOut,
  RefreshCw,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

function AppProductLogo({ variant = 'light', className = 'w-10 h-10' }) {
  const isDarkBg = variant === 'dark';
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect
        x="2"
        y="2"
        width="44"
        height="44"
        rx="12"
        fill={isDarkBg ? '#18181B' : '#FAF7F2'}
        stroke={isDarkBg ? '#27272A' : '#E7E0D6'}
        strokeWidth="1.5"
      />
      <path d="M12.8 18.2A12.5 12.5 0 0 1 20.5 11.9" stroke="#10B981" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M24.2 11.5A12.5 12.5 0 1 1 20.2 35.9" stroke="#F97316" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M16.2 33.8A12.5 12.5 0 0 1 12.3 27.6" stroke="#F97316" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M32.2 22.8L35.4 24L32.2 25.2Z" fill="#10B981" />
      <path
        d="M22.5 16.5C27.2 16.5 30.8 19.8 30.8 24C30.8 28.2 27.2 31.5 22.5 31.5"
        stroke={isDarkBg ? '#FFFFFF' : '#18181B'}
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <path d="M30.8 24H37.8" stroke={isDarkBg ? '#FFFFFF' : '#18181B'} strokeWidth="2.8" strokeLinecap="round" />
      <path
        d="M8.5 24H12.2L14.2 20.2L16.8 28.2L19.6 18.8L22.2 26.8L24.2 24H26"
        stroke="#F97316"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TangieBrandIcon({ variant = 'orange', className = 'w-10 h-10' }) {
  const isOrange = variant === 'orange';
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="44" height="44" rx="12" fill={isOrange ? '#F97316' : '#18181B'} />
      <path d="M13 13H35L32.5 16.5H26.2V36.5H21.8V16.5H15.5L13 13Z" fill="#FFFFFF" />
      <path
        d="M16.5 34.5C18.5 29.5 25.5 29.5 29.5 25.5C31.5 23.5 31.8 21.5 31.8 20.2L30.2 21.6C29.4 21.3 28.6 21.3 27.8 21.6L26.4 20.2C26.4 22.2 26.6 23.8 25.2 25.2C22.4 28 17.5 28.4 16.5 34.5Z"
        fill={isOrange ? '#FFFFFF' : '#F97316'}
      />
    </svg>
  );
}

function SleepingCatOnCard({ privacyMode = false }) {
  return (
    <div
      className="pointer-events-none select-none absolute -top-[52px] left-5 sm:left-8 z-20 w-[164px] h-[82px]"
      aria-hidden="true"
    >
      <svg viewBox="0 0 200 100" className="w-full h-full overflow-visible" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="catFurMain" x1="20" y1="18" x2="175" y2="70" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDBA74" />
            <stop offset="48%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#C2410C" />
          </linearGradient>
          <linearGradient id="catFurHead" x1="115" y1="10" x2="176" y2="62" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDBA74" />
            <stop offset="65%" stopColor="#FB923C" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
          <linearGradient id="catPawGrad" x1="120" y1="50" x2="128" y2="86" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FB923C" />
            <stop offset="55%" stopColor="#FDBA74" />
            <stop offset="100%" stopColor="#FFF7ED" />
          </linearGradient>
          <filter id="catShadow" x="-15%" y="-10%" width="130%" height="140%">
            <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#1C0F0A" floodOpacity="0.28" />
          </filter>
        </defs>

        {/* Soft contact shadow resting along the top edge of the card */}
        <ellipse cx="102" cy="63" rx="68" ry="5" fill="#1C0F0A" opacity="0.26" />

        {/* Gently swaying fluffy tail wrapping over the left side */}
        <g className="cat-tail-sway">
          <path
            d="M46 53 C28 54, 15 47, 17 37 C19 29, 28 28, 32 34 C34 38, 29 42, 26 40"
            stroke="#EA580C"
            strokeWidth="12"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M46 53 C28 54, 15 47, 17 37 C19 29, 28 28, 32 34"
            stroke="#FDBA74"
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.45"
            fill="none"
          />
          <path d="M22 44 L25 51" stroke="#9A3412" strokeWidth="2.8" strokeLinecap="round" opacity="0.5" />
          <path d="M32 48 L34 55" stroke="#9A3412" strokeWidth="2.8" strokeLinecap="round" opacity="0.45" />
        </g>

        {/* Breathing curled body */}
        <g className="cat-breathe" filter="url(#catShadow)">
          <path
            d="M42 62 C38 42, 54 24, 86 22 C116 20, 140 28, 152 44 C156 50, 154 58, 146 62 L42 62 Z"
            fill="url(#catFurMain)"
          />
          {/* Subtle organic ginger tabby stripes */}
          <path d="M68 26 C66 34, 68 42, 74 46" stroke="#9A3412" strokeWidth="4.2" strokeLinecap="round" opacity="0.28" />
          <path d="M86 23 C84 33, 86 43, 93 48" stroke="#9A3412" strokeWidth="4.5" strokeLinecap="round" opacity="0.3" />
          <path d="M106 24 C104 33, 106 42, 112 46" stroke="#9A3412" strokeWidth="4" strokeLinecap="round" opacity="0.26" />
          {/* Warm cream highlight along the back */}
          <path
            d="M58 34 C72 26, 96 25, 116 29"
            stroke="#FFEDD5"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.42"
          />
        </g>

        {/* Peaceful rounded head resting on its chest */}
        <g filter="url(#catShadow)">
          {/* Back ear (smooth rounded curve, not pointy craft triangle) */}
          <path d="M126 30 C123 18, 128 11, 134 15 C139 18, 141 25, 140 31 Z" fill="#EA580C" />
          <path d="M129 27 C128 20, 131 16, 134 18 C136 20, 137 24, 137 28 Z" fill="#FED7AA" opacity="0.85" />
          {/* Front ear */}
          <path d="M149 29 C153 16, 161 12, 166 17 C169 21, 167 30, 162 36 Z" fill="#F97316" />
          <path d="M153 28 C156 21, 160 18, 163 21 C164 24, 163 28, 160 32 Z" fill="#FED7AA" opacity="0.9" />

          {/* Main head contour */}
          <path
            d="M119 49 C118 33, 131 24, 148 25 C164 26, 174 37, 172 51 C171 60, 161 64, 146 64 C130 64, 120 58, 119 49 Z"
            fill="url(#catFurHead)"
          />
          {/* Soft cream muzzle & cheek fluff */}
          <ellipse cx="151" cy="54" rx="14" ry="8.5" fill="#FFF7ED" opacity="0.92" />
          {/* Delicate forehead tabby marks */}
          <path d="M143 27 C144 31, 144 34, 143 36" stroke="#9A3412" strokeWidth="2.2" strokeLinecap="round" opacity="0.38" />
          <path d="M149 26.5 C150 31, 150 34, 149 36.5" stroke="#9A3412" strokeWidth="2.2" strokeLinecap="round" opacity="0.38" />
          <path d="M155 28 C154.5 31.5, 154 34, 153 36" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" opacity="0.34" />

          {/* Tiny soft pink nose */}
          <path d="M151 50.5 C152.8 50.5, 153.8 51.8, 152.8 53 C152 53.8, 150.4 53.8, 149.6 53 C148.6 51.8, 149.4 50.5, 151 50.5 Z" fill="#FB7185" />
          {/* Serene tiny smile */}
          <path d="M147.2 55.2 C148.8 56.8, 150.5 56.4, 151.2 55 C151.9 56.4, 153.6 56.8, 155.2 55.2" stroke="#7C2D12" strokeWidth="1.4" strokeLinecap="round" fill="none" />

          {/* Sleeping closed eyelids (subtle & gentle) */}
          <path d="M135 45 C137.5 48, 141.5 48, 144 45" stroke="#431407" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M156 45 C158.5 48, 162.5 48, 165 45" stroke="#431407" strokeWidth="2" strokeLinecap="round" fill="none" />

          {/* Rosy cozy cheek blushes */}
          <ellipse cx="134" cy="50" rx="4" ry="2.2" fill="#FDA4AF" opacity="0.45" />
          <ellipse cx="166" cy="50" rx="3.8" ry="2.1" fill="#FDA4AF" opacity="0.45" />

          {/* Fine whiskers */}
          <path d="M162 52 L177 49.5" stroke="#FFF7ED" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
          <path d="M162 55 L178 55.5" stroke="#FFF7ED" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
          <path d="M138 53 L124 51.5" stroke="#FFF7ED" strokeWidth="1.2" strokeLinecap="round" opacity="0.65" />

          {/* Extra cozy tucked paw covering side of face when privacyMode is active */}
          {privacyMode && (
            <path
              d="M126 57 C124 47, 132 42, 139 47 C144 50, 142 59, 134 61 Z"
              fill="#FFF7ED"
              stroke="#FED7AA"
              strokeWidth="1.4"
            />
          )}
        </g>

        {/* Signature dangling fluffy paw draping lazily OVER the card's front edge */}
        <g>
          {/* Cast shadow of the hanging paw on the hero card */}
          <path
            d="M112 63 C112 72, 114 82, 121 85 C128 88, 134 81, 132 63 Z"
            fill="#1C0F0A"
            opacity="0.28"
            transform="translate(2, 3)"
          />
          <path
            d="M112 58 C111 67, 112 79, 119 83 C126 86, 133 80, 131 66 C130 61, 128 57, 124 56 Z"
            fill="url(#catPawGrad)"
          />
          {/* Cream sock tip */}
          <path
            d="M113.5 72 C114 78, 116.5 82.5, 120.5 83.2 C126 84, 130.5 79.5, 130.2 72 C126 74, 118 74, 113.5 72 Z"
            fill="#FFF7ED"
          />
          {/* Delicate toe lines */}
          <path d="M118.2 77.5 L118.4 81.8" stroke="#FDBA74" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M123.6 77.8 L123.5 82.1" stroke="#FDBA74" strokeWidth="1.3" strokeLinecap="round" />
        </g>

        {/* Front tucked secondary paw resting on the edge */}
        <ellipse cx="143" cy="63" rx="9" ry="5.2" fill="#FFF7ED" stroke="#FED7AA" strokeWidth="1.2" />
        <path d="M140.5 62.5 L140.5 66" stroke="#FDBA74" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M145.5 62.5 L145.5 66" stroke="#FDBA74" strokeWidth="1.2" strokeLinecap="round" />

        {/* Subtle floating sleepy Z's */}
        <text x="174" y="28" fill="#F97316" fontSize="11" fontWeight="900" className="cat-zzz-1">z</text>
        <text x="184" y="18" fill="#EA580C" fontSize="14" fontWeight="900" className="cat-zzz-2">Z</text>
      </svg>
    </div>
  );
}

function TangieMinimalCatBadge({ privacyMode = false, className = 'w-9 h-9' }) {
  return (
    <div
      className={`${className} rounded-xl bg-orange-100/90 border border-orange-200 flex items-center justify-center shrink-0`}
      title={privacyMode ? 'حالت خصوصی فعال است — چشم‌های تانجی بسته است' : 'تم اختصاصی گربه‌ای تانجی'}
    >
      <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M9 17 C8.5 11, 10 7.5, 13.5 11 L15 12.2 C16.8 11.7, 19.2 11.7, 21 12.2 L22.5 11 C26 7.5, 27.5 11, 27 17 C27 23.5, 23 27.5, 18 27.5 C13 27.5, 9 23.5, 9 17 Z"
          fill="#FB923C"
        />
        <ellipse cx="18" cy="22.5" rx="6" ry="3.8" fill="#FFF7ED" />
        <path d="M17.2 20.8 H18.8 L18 22 Z" fill="#FB7185" />
        {privacyMode ? (
          <>
            <path d="M12.5 17.8 C13.6 19.1, 15.2 19.1, 16.2 17.8" stroke="#431407" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M19.8 17.8 C20.8 19.1, 22.4 19.1, 23.5 17.8" stroke="#431407" strokeWidth="1.5" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="14.2" cy="17.8" r="1.45" fill="#2C1810" />
            <circle cx="21.8" cy="17.8" r="1.45" fill="#2C1810" />
            <circle cx="14.6" cy="17.3" r="0.45" fill="#FFFFFF" />
            <circle cx="22.2" cy="17.3" r="0.45" fill="#FFFFFF" />
          </>
        )}
      </svg>
    </div>
  );
}

function PatternLock({ onComplete, dark = false, error = false, size = 236 }) {
  const [selected, setSelected] = useState([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [pointer, setPointer] = useState(null);
  const containerRef = useRef(null);

  const dots = useMemo(() => {
    const pad = size * 0.17;
    const step = (size - pad * 2) / 2;
    const list = [];
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        list.push({ id: r * 3 + c, x: pad + c * step, y: pad + r * step });
      }
    }
    return list;
  }, [size]);

  const getLocalPoint = (e) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return null;
    const clientX = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
    const clientY = e.clientY ?? e.touches?.[0]?.clientY ?? 0;
    return { x: clientX - rect.left, y: clientY - rect.top };
  };

  const hitDot = (pt) => {
    if (!pt) return null;
    const hitRadius = size * 0.125;
    for (const d of dots) {
      if (Math.hypot(pt.x - d.x, pt.y - d.y) <= hitRadius) return d;
    }
    return null;
  };

  const handleStart = (e) => {
    e.preventDefault();
    const pt = getLocalPoint(e);
    const d = hitDot(pt);
    if (!d) return;
    setIsDrawing(true);
    setSelected([d.id]);
    setPointer(pt);
  };

  const handleMove = (e) => {
    if (!isDrawing) return;
    e.preventDefault();
    const pt = getLocalPoint(e);
    setPointer(pt);
    const d = hitDot(pt);
    if (d) {
      setSelected((prev) => (prev.includes(d.id) ? prev : [...prev, d.id]));
    }
  };

  const finishDraw = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    setPointer(null);
    if (selected.length > 0) {
      onComplete?.(selected.join('-'), selected.length);
    }
    setTimeout(() => setSelected([]), 240);
  };

  const strokeColor = error ? '#F43F5E' : '#F97316';

  return (
    <div
      ref={containerRef}
      style={{ width: size, height: size, touchAction: 'none' }}
      onPointerDown={handleStart}
      onPointerMove={handleMove}
      onPointerUp={finishDraw}
      onPointerCancel={finishDraw}
      onPointerLeave={finishDraw}
      className={`relative mx-auto select-none rounded-3xl border transition-colors ${
        dark ? 'bg-slate-800/70 border-slate-700' : 'bg-slate-50 border-slate-200'
      }`}
      aria-label="صفحه رسم الگوی امنیتی"
    >
      <svg width={size} height={size} className="absolute inset-0 pointer-events-none">
        {selected.length > 1 &&
          selected.slice(1).map((id, i) => {
            const a = dots[selected[i]];
            const b = dots[id];
            return (
              <line
                key={`${selected[i]}-${id}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={strokeColor}
                strokeWidth="5"
                strokeLinecap="round"
                opacity="0.85"
              />
            );
          })}
        {isDrawing && selected.length > 0 && pointer && (
          <line
            x1={dots[selected[selected.length - 1]].x}
            y1={dots[selected[selected.length - 1]].y}
            x2={pointer.x}
            y2={pointer.y}
            stroke={strokeColor}
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.45"
          />
        )}
        {dots.map((d) => {
          const active = selected.includes(d.id);
          return (
            <g key={d.id}>
              <circle
                cx={d.x}
                cy={d.y}
                r={active ? 18 : 13}
                fill={active ? strokeColor : dark ? '#334155' : '#CBD5E1'}
                opacity={active ? 0.22 : 0.45}
              />
              <circle
                cx={d.x}
                cy={d.y}
                r={active ? 7.5 : 5.5}
                fill={active ? strokeColor : dark ? '#94A3B8' : '#64748B'}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function SmartWaveIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <line x1="4" y1="10" x2="4" y2="14" />
      <line x1="8" y1="7" x2="8" y2="17" />
      <line x1="12" y1="4" x2="12" y2="20" />
      <line x1="16" y1="7" x2="16" y2="17" />
      <line x1="20" y1="10" x2="20" y2="14" />
    </svg>
  );
}

const THEMES = {
  modern: {
    id: 'modern',
    name: 'مدرن کلاسیک',
    desc: 'روشن، رسمی و همگانی‌پسند',
    isDark: false,
    pageBg: 'bg-[#F8FAFC]',
    sidebarBg: 'bg-white border-l border-slate-200',
    headerBg: 'bg-white/90 backdrop-blur border-b border-slate-200',
    card: 'bg-white border border-slate-200/80 rounded-3xl shadow-sm',
    subCard: 'bg-slate-50 border border-slate-200/60',
    heroCard: 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white rounded-3xl shadow-lg',
    textMain: 'text-slate-900',
    textMuted: 'text-slate-500',
    border: 'border-slate-200',
    input: 'bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-orange-500',
    primaryBtn: 'bg-orange-500 hover:bg-orange-600 text-white shadow-sm shadow-orange-500/20',
    secondaryBtn: 'bg-slate-100 hover:bg-slate-200 text-slate-700',
    accentSoft: 'bg-orange-500/10 text-orange-600',
    logoBox: 'bg-orange-50 border border-orange-100',
    navActive: 'bg-orange-500/10 text-orange-600 font-black',
    navIdle: 'text-slate-500 hover:bg-slate-100',
    previewColors: ['#F8FAFC', '#F97316', '#0F172A'],
  },
  neon: {
    id: 'neon',
    name: 'شبِ نئون',
    desc: 'دارک مود چشم‌نواز و مدرن',
    isDark: true,
    pageBg: 'bg-[#090D16]',
    sidebarBg: 'bg-[#0F172A] border-l border-slate-800',
    headerBg: 'bg-[#0F172A]/90 backdrop-blur border-b border-slate-800',
    card: 'bg-[#111827] border border-slate-800 rounded-3xl shadow-lg',
    subCard: 'bg-slate-900/80 border border-slate-800',
    heroCard: 'bg-gradient-to-br from-orange-600 via-orange-500 to-amber-600 text-white rounded-3xl shadow-lg shadow-orange-950/50',
    textMain: 'text-slate-100',
    textMuted: 'text-slate-400',
    border: 'border-slate-800',
    input: 'bg-slate-900 border border-slate-700 text-slate-100 focus:outline-none focus:border-orange-500',
    primaryBtn: 'bg-orange-500 hover:bg-orange-600 text-white shadow-md shadow-orange-500/20',
    secondaryBtn: 'bg-slate-800 hover:bg-slate-700 text-slate-200',
    accentSoft: 'bg-orange-500/15 text-orange-400',
    logoBox: 'bg-slate-800 border border-slate-700',
    navActive: 'bg-orange-500/15 text-orange-400 font-black',
    navIdle: 'text-slate-400 hover:bg-slate-800/70',
    previewColors: ['#090D16', '#F97316', '#10B981'],
  },
  emerald: {
    id: 'emerald',
    name: 'زمردی لوکس',
    desc: 'استایل بانکی سبز و طلایی',
    isDark: false,
    pageBg: 'bg-[#F2F7F5]',
    sidebarBg: 'bg-white border-l border-emerald-100',
    headerBg: 'bg-white/90 backdrop-blur border-b border-emerald-100',
    card: 'bg-white border border-emerald-100 rounded-3xl shadow-sm',
    subCard: 'bg-emerald-50/50 border border-emerald-100',
    heroCard: 'bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900 text-white rounded-3xl shadow-lg',
    textMain: 'text-emerald-950',
    textMuted: 'text-emerald-700/70',
    border: 'border-emerald-100',
    input: 'bg-emerald-50/50 border border-emerald-200 text-emerald-950 focus:outline-none focus:border-emerald-600',
    primaryBtn: 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm shadow-emerald-600/20',
    secondaryBtn: 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800',
    accentSoft: 'bg-emerald-500/10 text-emerald-700',
    logoBox: 'bg-emerald-50 border border-emerald-200',
    navActive: 'bg-emerald-600/10 text-emerald-700 font-black',
    navIdle: 'text-emerald-800/60 hover:bg-emerald-50',
    previewColors: ['#F2F7F5', '#059669', '#D97706'],
  },
  minimal: {
    id: 'minimal',
    name: 'مینیمال جوهری',
    desc: 'سیاه و سفید خالص و خلوت',
    isDark: false,
    pageBg: 'bg-[#FAFAFA]',
    sidebarBg: 'bg-white border-l border-zinc-200',
    headerBg: 'bg-white/90 backdrop-blur border-b border-zinc-200',
    card: 'bg-white border border-zinc-200 rounded-3xl shadow-none',
    subCard: 'bg-zinc-50 border border-zinc-200/80',
    heroCard: 'bg-zinc-900 text-white rounded-3xl shadow-md',
    textMain: 'text-zinc-900',
    textMuted: 'text-zinc-500',
    border: 'border-zinc-200',
    input: 'bg-zinc-50 border border-zinc-300 text-zinc-900 focus:outline-none focus:border-zinc-900',
    primaryBtn: 'bg-zinc-900 hover:bg-zinc-800 text-white',
    secondaryBtn: 'bg-zinc-100 hover:bg-zinc-200 text-zinc-800',
    accentSoft: 'bg-zinc-900/10 text-zinc-900',
    logoBox: 'bg-zinc-100 border border-zinc-200',
    navActive: 'bg-zinc-900 text-white font-black',
    navIdle: 'text-zinc-500 hover:bg-zinc-100',
    previewColors: ['#FAFAFA', '#18181B', '#71717A'],
  },
  tangie: {
    id: 'tangie',
    name: 'نسخه اختصاصی تانجی 🐾',
    desc: 'تم گرم، مینیمال و گربه‌ای با تانجی خوابالو',
    isDark: false,
    pageBg: 'tangie-paw-bg',
    sidebarBg: 'bg-[#FFFDF9]/95 backdrop-blur border-l border-orange-200/80',
    headerBg: 'bg-[#FFFDF9]/90 backdrop-blur border-b border-orange-200/70',
    card: 'bg-white/95 border border-orange-200/75 rounded-3xl shadow-sm shadow-orange-900/5',
    subCard: 'bg-[#FFF6EC] border border-orange-200/65',
    heroCard: 'bg-gradient-to-br from-[#3E2723] via-[#5D4037] to-[#D95B1C] text-white rounded-3xl shadow-xl shadow-orange-950/15',
    textMain: 'text-[#2C1810]',
    textMuted: 'text-[#8D6E63]',
    border: 'border-orange-200/75',
    input: 'bg-[#FFF9F2] border border-orange-200 text-[#2C1810] focus:outline-none focus:border-orange-500',
    primaryBtn: 'bg-orange-500 hover:bg-orange-600 text-white shadow-sm shadow-orange-500/30',
    secondaryBtn: 'bg-orange-100/80 hover:bg-orange-200/80 text-[#5D4037]',
    accentSoft: 'bg-orange-500/15 text-orange-700',
    logoBox: 'bg-orange-50 border border-orange-200/80',
    navActive: 'bg-orange-500/15 text-orange-700 font-black',
    navIdle: 'text-[#795548] hover:bg-orange-100/55',
    previewColors: ['#FFF8F1', '#F97316', '#3E2723'],
  },
};

const IRAN_BANKS = [
  { name: 'بلوبانک', prefixes: ['621986'] },
  { name: 'بانک ملت', prefixes: ['610433', '991975'] },
  { name: 'بانک ملی', prefixes: ['603799'] },
  { name: 'بانک سامان', prefixes: ['621986'] },
  { name: 'بانک پاسارگاد', prefixes: ['502229', '639347'] },
  { name: 'بانک صادرات', prefixes: ['603769'] },
  { name: 'بانک تجارت', prefixes: ['627353', '585983'] },
  { name: 'بانک سپه', prefixes: ['589210'] },
  { name: 'بانک پارسیان', prefixes: ['622106', '639194', '627884'] },
  { name: 'بانک اقتصاد نوین', prefixes: ['627412'] },
  { name: 'بانک آینده', prefixes: ['636214'] },
  { name: 'بانک شهر', prefixes: ['502806', '504706'] },
  { name: 'بانک مهر ایران', prefixes: ['606373'] },
  { name: 'بانک رسالت', prefixes: ['504172'] },
  { name: 'بانک سینا', prefixes: ['639346'] },
  { name: 'بانک رفاه', prefixes: ['589463'] },
  { name: 'بانک مسکن', prefixes: ['628023'] },
  { name: 'بانک کشاورزی', prefixes: ['603770', '639217'] },
  { name: 'پست بانک', prefixes: ['627760'] },
  { name: 'بانک دی', prefixes: ['502938'] },
  { name: 'بانک گردشگری', prefixes: ['505416'] },
  { name: 'بانک ایران‌زمین', prefixes: ['505785'] },
  { name: 'بانک کارآفرین', prefixes: ['627488', '502910'] },
  { name: 'بانک سرمایه', prefixes: ['639607'] },
  { name: 'بانک ملل', prefixes: ['606256'] },
  { name: 'بانک توسعه تعاون', prefixes: ['502908'] },
  { name: 'بانک توسعه صادرات', prefixes: ['627648', '207177'] },
  { name: 'ویپاد (پاسارگاد)', prefixes: [] },
  { name: 'بانکینو (خاورمیانه)', prefixes: ['585947'] },
  { name: 'بانک قوامین', prefixes: ['639599'] },
  { name: 'بانک انصار', prefixes: ['627381'] },
  { name: 'بانک حکمت ایرانیان', prefixes: ['636949'] },
  { name: 'بانک کوثر', prefixes: ['505801'] },
  { name: 'مهر اقتصاد', prefixes: ['639370'] },
];

const CUSTOM_BANK_VALUE = '__custom__';

function formatCardDigits(raw) {
  const digits = toEnglishDigits(raw).replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1-');
}

function detectBankFromCard(raw) {
  const digits = toEnglishDigits(raw).replace(/\D/g, '');
  if (digits.length < 6) return '';
  const prefix = digits.slice(0, 6);
  const found = IRAN_BANKS.find((b) => b.prefixes.includes(prefix));
  return found ? found.name : '';
}

const GROUP_TEMPLATES = [
  {
    id: 'trip',
    name: 'سفر',
    emoji: '🌲',
    defaultTitle: 'سفر آخر هفته',
    desc: 'ویلا، بنزین، شام و خرید مسیر',
    presets: [
      { label: 'اجاره ویلا / اقامت', amount: 1500000, category: 'سفر' },
      { label: 'بنزین و عوارض', amount: 300000, category: 'رفت‌وآمد' },
      { label: 'شام گروهی', amount: 650000, category: 'غذا' },
      { label: 'تنقلات مسیر', amount: 220000, category: 'خرید خونه' },
    ],
  },
  {
    id: 'roommates',
    name: 'هم‌خانه',
    emoji: '🏠',
    defaultTitle: 'خرج خونه',
    desc: 'اجاره، سوپرمارکت، اینترنت و قبض',
    presets: [
      { label: 'سوپرمارکت هفته', amount: 480000, category: 'خرید خونه' },
      { label: 'اینترنت و قبض', amount: 350000, category: 'عمومی' },
      { label: 'نان و لبنیات', amount: 120000, category: 'غذا' },
      { label: 'شوینده و نظافت', amount: 200000, category: 'خرید خونه' },
    ],
  },
  {
    id: 'university',
    name: 'دانشگاه',
    emoji: '🎓',
    defaultTitle: 'اکیپ دانشگاه',
    desc: 'جزوه، کافه، سلف و اسنپ',
    presets: [
      { label: 'جزوه و کپی', amount: 95000, category: 'عمومی' },
      { label: 'ناهار سلف / بوفه', amount: 160000, category: 'غذا' },
      { label: 'کافه بین کلاس', amount: 240000, category: 'کافه' },
      { label: 'اسنپ مشترک', amount: 110000, category: 'رفت‌وآمد' },
    ],
  },
  {
    id: 'office',
    name: 'خرج شرکت',
    emoji: '💼',
    defaultTitle: 'تیم شرکت',
    desc: 'ناهار تیم، چای، تولد همکار',
    presets: [
      { label: 'ناهار تیمی', amount: 720000, category: 'غذا' },
      { label: 'چای و تنقلات', amount: 180000, category: 'کافه' },
      { label: 'کادو همکار', amount: 500000, category: 'تفریح' },
      { label: 'پیک / تاکسی', amount: 140000, category: 'رفت‌وآمد' },
    ],
  },
  {
    id: 'birthday',
    name: 'تولد',
    emoji: '🎂',
    defaultTitle: 'جشن تولد',
    desc: 'کیک، هدیه مشترک، تزئینات و شام',
    presets: [
      { label: 'کیک تولد', amount: 550000, category: 'غذا' },
      { label: 'هدیه مشترک', amount: 1200000, category: 'تفریح' },
      { label: 'بادکنک و تزئین', amount: 280000, category: 'خرید خونه' },
      { label: 'نوشیدنی و فینگرفود', amount: 460000, category: 'کافه' },
    ],
  },
];

const CHALLENGE_TEMPLATES = [
  {
    id: 'ch-21',
    emoji: '🔥',
    title: 'چالش ۲۱ روزه پس‌انداز',
    target: 1050000,
    stepAmount: 50000,
    totalSteps: 21,
    stepLabel: 'روز',
    desc: 'هر روز فقط ۵۰ هزار تومان کنار بگذارید',
  },
  {
    id: 'ch-52',
    emoji: '🏆',
    title: 'چالش ۵۲ هفته‌ای',
    target: 5200000,
    stepAmount: 100000,
    totalSteps: 52,
    stepLabel: 'هفته',
    desc: 'هفته‌ای ۱۰۰ هزار تومان برای پس‌انداز سالانه',
  },
  {
    id: 'ch-emerg',
    emoji: '🛡️',
    title: 'صندوق اضطراری سریع',
    target: 3000000,
    stepAmount: 300000,
    totalSteps: 10,
    stepLabel: 'مرحله',
    desc: '۱۰ مرحله ۳۰۰ هزار تومانی تا امنیت مالی',
  },
];

const CATEGORIES = ['غذا', 'کافه', 'رفت‌وآمد', 'خرید خونه', 'تفریح', 'سفر', 'عمومی'];
const PIE_COLORS = ['#F97316', '#10B981', '#3B82F6', '#8B5CF6', '#EC4899', '#F59E0B', '#64748B'];
const DEFAULT_WORKER_URL = (import.meta.env.VITE_WORKER_API_URL || '').trim();
const API_BASE_URL = DEFAULT_WORKER_URL
  ? DEFAULT_WORKER_URL.replace(/\/api\/parse-expense\/?$/, '')
  : 'https://donggo-api.tangi.workers.dev';
const AUTH_STORAGE_KEY = 'donggo_auth_v1';
const STORAGE_KEY = 'donggo_tangie_v4';

function loadAuth() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function loadInitial(key, fallback) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed[key] !== undefined ? parsed[key] : fallback;
  } catch {
    return fallback;
  }
}

function toEnglishDigits(str) {
  if (typeof str !== 'string') return String(str ?? '');
  return str
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 1776))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 1632))
    .replace(/,/g, '');
}

function formatToman(num) {
  const n = Math.round(Number(num) || 0);
  return n.toLocaleString('fa-IR');
}

function getTodayLabel() {
  try {
    return new Intl.DateTimeFormat('fa-IR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());
  } catch {
    return '۱۴۰۵/۱۰/۱۰';
  }
}

function downloadFile(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function calculateExactSplits(totalAmount, memberIds, adjustments = {}) {
  if (!memberIds || memberIds.length === 0) return [];
  const total = Math.max(0, Math.round(Number(totalAmount) || 0));
  let totalAdj = 0;
  for (const uid of memberIds) totalAdj += Number(adjustments[uid]) || 0;
  const basePool = Math.max(0, total - totalAdj);
  const baseShare = Math.floor(basePool / memberIds.length);
  let remainder = basePool - baseShare * memberIds.length;

  return memberIds.map((userId) => {
    const extra = remainder > 0 ? 1 : 0;
    if (remainder > 0) remainder -= 1;
    const shareAmount = Math.max(0, baseShare + (Number(adjustments[userId]) || 0) + extra);
    return { userId, shareAmount };
  });
}

function calculateNetBalances(expenses, settlements = []) {
  const balances = {};
  const add = (uid, amt) => {
    balances[uid] = (balances[uid] || 0) + amt;
  };
  for (const exp of expenses) {
    add(exp.payerId, exp.totalAmount);
    for (const sp of exp.splits) add(sp.userId, -sp.shareAmount);
  }
  for (const st of settlements) {
    add(st.fromUserId, st.amount);
    add(st.toUserId, -st.amount);
  }
  return balances;
}

function simplifyDebts(balances) {
  const debtors = [];
  const creditors = [];
  for (const [userId, amount] of Object.entries(balances)) {
    if (amount < -10) debtors.push({ userId, amount: Math.abs(amount) });
    else if (amount > 10) creditors.push({ userId, amount });
  }
  const transfers = [];
  while (debtors.length > 0 && creditors.length > 0) {
    debtors.sort((a, b) => b.amount - a.amount);
    creditors.sort((a, b) => b.amount - a.amount);
    const d = debtors[0];
    const c = creditors[0];
    const settled = Math.min(d.amount, c.amount);
    transfers.push({ from: d.userId, to: c.userId, amount: Math.round(settled) });
    d.amount -= settled;
    c.amount -= settled;
    if (d.amount <= 10) debtors.shift();
    if (c.amount <= 10) creditors.shift();
  }
  return transfers;
}

function parseSmartPersianText(rawText, activeGroup, accounts) {
  const text = toEnglishDigits(rawText).trim();
  let category = 'عمومی';
  if (/شام|ناهار|صبحانه|رستوران|پیتزا|کباب|ساندویچ|غذا|فست/.test(text)) category = 'غذا';
  else if (/کافه|قهوه|لاته|چای|بستنی|کیک/.test(text)) category = 'کافه';
  else if (/اسنپ|تاکسی|بنزین|مترو|اتوبوس|بلیط|رفت/.test(text)) category = 'رفت‌وآمد';
  else if (/سوپرمارکت|نان|میوه|خرید خونه|پروتئین|شیر/.test(text)) category = 'خرید خونه';
  else if (/سینما|کنسرت|بازی|استخر|تفریح/.test(text)) category = 'تفریح';
  else if (/ویلا|هتل|سفر|اقامت|شمال/.test(text)) category = 'سفر';

  let totalAmount = 0;
  if (/یک\s*و\s*دویست|یه\s*و\s*دویست/.test(text)) totalAmount = 1200000;
  else if (/یک\s*و\s*پونصد|یه\s*و\s*پونصد|یک\s*و\s*نیم/.test(text)) totalAmount = 1500000;
  else if (/دو\s*میلیون/.test(text)) totalAmount = 2000000;
  else if (/یه\s*تومن|یک\s*تومن|یک\s*میلیون/.test(text)) totalAmount = 1000000;
  else {
    const numMatches = text.match(/\d+(\.\d+)?/g);
    if (numMatches && numMatches.length > 0) {
      let first = parseFloat(numMatches[0]);
      if (/میلیون/.test(text) && first < 100) totalAmount = Math.round(first * 1000000);
      else if (first < 2000) totalAmount = Math.round(first * 1000);
      else totalAmount = Math.round(first);
    }
  }
  if (totalAmount <= 0) totalAmount = 150000;

  const members = activeGroup?.members || [];
  const mentionedMembers = members.filter((m) => m.id !== 'u-me' && text.includes(m.name));
  const isGroup = mentionedMembers.length > 0 || /دونگ|بچه‌ها|گروه|شریک|تقسیم|با هم/.test(text);

  if (!isGroup || !activeGroup) {
    const isIncome = /واریز|حقوق|درآمد|گرفتم|پاداش|فروختم/.test(text);
    return {
      mode: 'personal',
      type: isIncome ? 'income' : 'expense',
      accountId: accounts[0]?.id || 'acc-1',
      totalAmount,
      category,
      description: rawText.slice(0, 48),
    };
  }

  let payerId = 'u-me';
  if (!/من\s|خودم|دادم|پرداخت کردم|حساب کردم/.test(text) && mentionedMembers.length > 0) {
    payerId = mentionedMembers[0].id;
  }

  let participantIds =
    mentionedMembers.length > 0
      ? Array.from(new Set(['u-me', ...mentionedMembers.map((m) => m.id)]))
      : members.map((m) => m.id);

  const adjustments = {};
  for (const m of members) {
    const lessRegex = new RegExp(`${m.name}[^\\d]{0,25}(\\d+)[^\\n]{0,15}(کمتر|نخورد|نگرفت)`);
    const moreRegex = new RegExp(`${m.name}[^\\d]{0,25}(\\d+)[^\\n]{0,15}(بیشتر|اضافه)`);
    const lessMatch = text.match(lessRegex);
    const moreMatch = text.match(moreRegex);
    if (lessMatch) {
      const val = parseInt(lessMatch[1], 10);
      adjustments[m.id] = -(val < 2000 ? val * 1000 : val);
      if (!participantIds.includes(m.id)) participantIds.push(m.id);
    } else if (moreMatch) {
      const val = parseInt(moreMatch[1], 10);
      adjustments[m.id] = val < 2000 ? val * 1000 : val;
      if (!participantIds.includes(m.id)) participantIds.push(m.id);
    }
  }

  return {
    mode: 'group',
    groupId: activeGroup.id,
    payerId,
    totalAmount,
    category,
    description: rawText.slice(0, 48),
    splits: calculateExactSplits(totalAmount, participantIds, adjustments),
  };
}

function parseBankSms(rawSms) {
  const text = toEnglishDigits(rawSms);
  const isIncome = /واریز|بستانکار|\+/.test(text) && !/برداشت|خرید|انتقال وجه به/.test(text);
  let bank = 'بانک';
  if (/بلو|blu/i.test(text)) bank = 'بلوبانک';
  else if (/ملت/.test(text)) bank = 'بانک ملت';
  else if (/ملی/.test(text)) bank = 'بانک ملی';
  else if (/سامان/.test(text)) bank = 'بانک سامان';
  else if (/پاسارگاد/.test(text)) bank = 'بانک پاسارگاد';

  let amount = 0;
  const amountMatch = text.match(/(?:مبلغ|برداشت|واریز|خرید|-)[^\d]{0,12}(\d{3,})/);
  if (amountMatch) amount = parseInt(amountMatch[1].replace(/,/g, ''), 10);
  else {
    const anyNum = text.match(/\d{4,}/);
    if (anyNum) amount = parseInt(anyNum[0], 10);
  }
  if (/ریال/.test(text) && amount >= 10000) amount = Math.round(amount / 10);

  return {
    bank,
    type: isIncome ? 'income' : 'expense',
    amount: amount || 250000,
    description: isIncome ? `واریز به ${bank}` : `خرید با کارت ${bank}`,
  };
}

const DEMO_ACCOUNTS = [
  { id: 'acc-default', name: 'کیف پول نقد', number: 'نقدی روزمره', balance: 0, color: 'from-emerald-600 to-teal-700' },
];

const DEMO_PERSONAL_TX = [];
const DEMO_SHORTCUTS = [];
const DEMO_BUDGETS = [];
const DEMO_BILLS = [];
const DEMO_GOALS = [];
const DEMO_CONTACTS = [];
const DEMO_GROUPS = [];

const SAMPLE_OCR_RECEIPT = [
  { id: 'ocr-1', name: 'پیتزا پپرونی ایتالیایی', price: 380000 },
  { id: 'ocr-2', name: 'پاستا آلفردو مرغ', price: 320000 },
  { id: 'ocr-3', name: 'سالاد سزار گریل', price: 240000 },
  { id: 'ocr-4', name: 'سیب‌زمینی ویژه', price: 160000 },
  { id: 'ocr-5', name: 'نوشابه و دوغ (۳ عدد)', price: 90000 },
];

const VOICE_EXAMPLES = [
  'دیشب ۴۵۰ تومن پول شام دادم، من و علی و رضا بودیم ولی رضا ۵۰ تومن کمتر خورد',
  'علی ۳۰۰ تومن پول کافه داد برای من و علی و سارا',
  'امروز ۱۸۰ تومن پول اسنپ دادم',
  'یک و دویست خرید خونه کردم برای همه بچه‌ها',
];

export default function App() {
  const [accounts, setAccounts] = useState(() => loadInitial('accounts', DEMO_ACCOUNTS));
  const [personalTx, setPersonalTx] = useState(() => loadInitial('personalTx', DEMO_PERSONAL_TX));
  const [shortcuts, setShortcuts] = useState(() => loadInitial('shortcuts', DEMO_SHORTCUTS));
  const [budgets, setBudgets] = useState(() => loadInitial('budgets', DEMO_BUDGETS));
  const [bills, setBills] = useState(() => loadInitial('bills', DEMO_BILLS));
  const [savingsGoals, setSavingsGoals] = useState(() => loadInitial('savingsGoals', DEMO_GOALS));
  const [groups, setGroups] = useState(() => loadInitial('groups', DEMO_GROUPS));
  const [contacts, setContacts] = useState(() => loadInitial('contacts', DEMO_CONTACTS));
  const [activeGroupId, setActiveGroupId] = useState(() => loadInitial('activeGroupId', ''));
  const [appPin, setAppPin] = useState(() => loadInitial('appPin', ''));
  const [appPattern, setAppPattern] = useState(() => loadInitial('appPattern', ''));
  const [lockType, setLockType] = useState(() => {
    const saved = loadInitial('lockType', '');
    if (saved) return saved;
    return loadInitial('appPin', '') ? 'pin' : 'none';
  });
  const [privacyMode, setPrivacyMode] = useState(() => loadInitial('privacyMode', false));
  const [themeId, setThemeId] = useState(() => loadInitial('themeId', 'modern'));
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => loadInitial('sidebarCollapsed', false));

  const theme = THEMES[themeId] || THEMES.modern;
  const isDark = theme.isDark;
  const isCatTheme = themeId === 'tangie';

  const hasActiveLock =
    (lockType === 'pin' && Boolean(appPin)) || (lockType === 'pattern' && Boolean(appPattern));
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLocked, setIsLocked] = useState(() => {
    const savedType = loadInitial('lockType', loadInitial('appPin', '') ? 'pin' : 'none');
    if (savedType === 'pin') return Boolean(loadInitial('appPin', ''));
    if (savedType === 'pattern') return Boolean(loadInitial('appPattern', ''));
    return false;
  });
  const [pinInput, setPinInput] = useState('');
  const [newPinDraft, setNewPinDraft] = useState('');
  const [lockModeDraft, setLockModeDraft] = useState(() =>
    loadInitial('lockType', 'pin') === 'pattern' ? 'pattern' : 'pin'
  );
  const [lockError, setLockError] = useState(false);
  const [toast, setToast] = useState(null);

  const [showSmartModal, setShowSmartModal] = useState(false);
  const [aiInput, setAiInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isParsing, setIsParsing] = useState(false);
  const [draftEntry, setDraftEntry] = useState(null);
  const recognitionRef = useRef(null);

  const [showThemeModal, setShowThemeModal] = useState(false);
  const [showChatDrawer, setShowChatDrawer] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    {
      role: 'assistant',
      text: 'سلام! من دستیار مالی دونگ‌گو (از گروه تانجی) هستم. می‌تونی درباره بیشترین خرجت، وضعیت بدهی‌های دونگ یا موجودی واقعیت ازم بپرسی.',
    },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);

  const [editingBudgetCat, setEditingBudgetCat] = useState(null);
  const [editingBudgetVal, setEditingBudgetVal] = useState('');

  const [showReportModal, setShowReportModal] = useState(false);
  const [showGuestModal, setShowGuestModal] = useState(false);
  const [showOcrModal, setShowOcrModal] = useState(false);
  const [ocrItems] = useState(SAMPLE_OCR_RECEIPT);
  const [ocrSelections, setOcrSelections] = useState({});
  const [showAddMemberModal, setShowAddMemberModal] = useState(false);
  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberCard, setNewMemberCard] = useState('');
  const [newMemberBank, setNewMemberBank] = useState('');
  const [newMemberCustomBank, setNewMemberCustomBank] = useState('');
  const [saveMemberToContacts, setSaveMemberToContacts] = useState(true);
  const [contactSearch, setContactSearch] = useState('');
  const [showContactModal, setShowContactModal] = useState(false);
  const [editingContactId, setEditingContactId] = useState(null);
  const [contactName, setContactName] = useState('');
  const [contactCard, setContactCard] = useState('');
  const [contactBank, setContactBank] = useState('');
  const [contactCustomBank, setContactCustomBank] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactNote, setContactNote] = useState('');
  const [showAddGroupModal, setShowAddGroupModal] = useState(false);
  const [newGroupName, setNewGroupName] = useState('');
  const [selectedGroupTemplateId, setSelectedGroupTemplateId] = useState('trip');
  const [showChallengeModal, setShowChallengeModal] = useState(false);
  const [showWrappedModal, setShowWrappedModal] = useState(false);
  const [wrappedSlide, setWrappedSlide] = useState(0);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const [authUser, setAuthUser] = useState(() => loadAuth());
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [authUsername, setAuthUsername] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [syncStatus, setSyncStatus] = useState('idle');
  const syncTimerRef = useRef(null);

  const [showAddShortcut, setShowAddShortcut] = useState(false);
  const [newScLabel, setNewScLabel] = useState('');
  const [newScAmount, setNewScAmount] = useState('');
  const [newScEmoji, setNewScEmoji] = useState('🛍️');
  const [showAddBill, setShowAddBill] = useState(false);
  const [newBillTitle, setNewBillTitle] = useState('');
  const [newBillAmount, setNewBillAmount] = useState('');
  const [newBillDue, setNewBillDue] = useState('۲۵ دی');
  const [showAddGoal, setShowAddGoal] = useState(false);
  const [newGoalTitle, setNewGoalTitle] = useState('');
  const [newGoalTarget, setNewGoalTarget] = useState('');

  const [bankNotifBanner, setBankNotifBanner] = useState(null);
  const [smsText, setSmsText] = useState('');
  const [parsedSms, setParsedSms] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          accounts,
          personalTx,
          shortcuts,
          budgets,
          bills,
          savingsGoals,
          groups,
          contacts,
          activeGroupId,
          appPin,
          appPattern,
          lockType,
          privacyMode,
          themeId,
          sidebarCollapsed,
        })
      );
    } catch {
      // Ignore quota errors
    }
  }, [accounts, personalTx, shortcuts, budgets, bills, savingsGoals, groups, contacts, activeGroupId, appPin, appPattern, lockType, privacyMode, themeId, sidebarCollapsed]);

  const getCurrentSnapshot = () => ({
    accounts,
    personalTx,
    shortcuts,
    budgets,
    bills,
    savingsGoals,
    groups,
    contacts,
    activeGroupId,
    appPin,
    appPattern,
    lockType,
    privacyMode,
    themeId,
    sidebarCollapsed,
  });

  const applyCloudSnapshot = (snap) => {
    if (!snap || typeof snap !== 'object') return;
    if (Array.isArray(snap.accounts)) setAccounts(snap.accounts);
    if (Array.isArray(snap.personalTx)) setPersonalTx(snap.personalTx);
    if (Array.isArray(snap.shortcuts)) setShortcuts(snap.shortcuts);
    if (Array.isArray(snap.budgets)) setBudgets(snap.budgets);
    if (Array.isArray(snap.bills)) setBills(snap.bills);
    if (Array.isArray(snap.savingsGoals)) setSavingsGoals(snap.savingsGoals);
    if (Array.isArray(snap.groups)) setGroups(snap.groups);
    if (Array.isArray(snap.contacts)) setContacts(snap.contacts);
    if (typeof snap.activeGroupId === 'string') setActiveGroupId(snap.activeGroupId);
    if (typeof snap.appPin === 'string') setAppPin(snap.appPin);
    if (typeof snap.appPattern === 'string') setAppPattern(snap.appPattern);
    if (typeof snap.lockType === 'string') setLockType(snap.lockType);
    if (typeof snap.privacyMode === 'boolean') setPrivacyMode(snap.privacyMode);
    if (snap.themeId && THEMES[snap.themeId]) setThemeId(snap.themeId);
    if (typeof snap.sidebarCollapsed === 'boolean') setSidebarCollapsed(snap.sidebarCollapsed);
  };

  const syncToCloud = async (tokenOverride, silent = false) => {
    const token = tokenOverride || authUser?.token;
    if (!token) return;
    setSyncStatus('syncing');
    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/sync`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ data: getCurrentSnapshot() }),
      });
      const json = await res.json();
      if (res.ok && json?.success) {
        const nextAuth = { ...(authUser || {}), token, updatedAt: json.updatedAt };
        setAuthUser((prev) => (prev ? { ...prev, updatedAt: json.updatedAt } : nextAuth));
        try {
          localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ ...(loadAuth() || {}), updatedAt: json.updatedAt }));
        } catch {
          // ignore
        }
        setSyncStatus('synced');
        if (!silent) showToast('اطلاعات با موفقیت در حساب کاربری ذخیره شد!');
      } else {
        setSyncStatus('error');
        if (!silent) showToast(json?.error || 'خطا در همگام‌سازی ابری.', 'error');
      }
    } catch {
      setSyncStatus('error');
      if (!silent) showToast('اتصال به سرور برقرار نشد؛ تغییرات روی دستگاه ذخیره است.', 'error');
    }
  };

  const restoreFromCloud = async () => {
    if (!authUser?.token) return;
    setSyncStatus('syncing');
    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/me`, {
        headers: { Authorization: `Bearer ${authUser.token}` },
      });
      const json = await res.json();
      if (res.ok && json?.success) {
        if (json.data) {
          applyCloudSnapshot(json.data);
          showToast('اطلاعات از حساب کاربری بازیابی شد!');
        } else {
          showToast('هنوز داده‌ای در سرور برای این حساب ذخیره نشده است.', 'info');
        }
        setSyncStatus('synced');
      } else {
        setSyncStatus('error');
        showToast(json?.error || 'خطا در بازیابی اطلاعات.', 'error');
      }
    } catch {
      setSyncStatus('error');
      showToast('اتصال به سرور برقرار نشد.', 'error');
    }
  };

  const handleAuthSubmit = async (e) => {
    e?.preventDefault?.();
    const u = authUsername.trim().toLowerCase();
    const p = authPassword;
    if (u.length < 3) {
      setAuthError('نام کاربری باید حداقل ۳ کاراکتر انگلیسی یا عدد باشد.');
      return;
    }
    if (p.length < 4) {
      setAuthError('رمز عبور باید حداقل ۴ کاراکتر باشد.');
      return;
    }
    setAuthError('');
    setAuthLoading(true);
    try {
      const endpoint = authMode === 'register' ? '/api/auth/register' : '/api/auth/login';
      const payload =
        authMode === 'register'
          ? { username: u, password: p, data: getCurrentSnapshot() }
          : { username: u, password: p };
      const res = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok || !json?.success) {
        setAuthError(json?.error || 'انجام عملیات ناموفق بود.');
        setAuthLoading(false);
        return;
      }
      const nextAuth = {
        username: json.username,
        token: json.token,
        updatedAt: json.updatedAt || new Date().toISOString(),
      };
      setAuthUser(nextAuth);
      try {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextAuth));
      } catch {
        // ignore
      }
      if (authMode === 'login' && json.data) {
        applyCloudSnapshot(json.data);
      }
      setAuthPassword('');
      setShowAuthModal(false);
      setSyncStatus('synced');
      showToast(
        authMode === 'register'
          ? `حساب «${json.username}» ساخته و اطلاعات ذخیره شد!`
          : `خوش آمدید ${json.username}! اطلاعات بازیابی شد.`
      );
    } catch {
      setAuthError('ارتباط با سرور برقرار نشد؛ لطفاً اینترنت را بررسی کنید.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    setAuthUser(null);
    setSyncStatus('idle');
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // ignore
    }
    showToast('از حساب کاربری خارج شدید.', 'info');
  };

  useEffect(() => {
    if (!authUser?.token) return;
    if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
    syncTimerRef.current = setTimeout(() => {
      syncToCloud(authUser.token, true);
    }, 1800);
    return () => {
      if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
    };
  }, [accounts, personalTx, shortcuts, budgets, bills, savingsGoals, groups, contacts, activeGroupId, themeId]);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3200);
  };

  const showMoney = (val) => (privacyMode ? '••••••' : formatToman(val));
  const activeGroup = useMemo(() => groups.find((g) => g.id === activeGroupId) || groups[0], [groups, activeGroupId]);
  const totalBankBalance = useMemo(() => accounts.reduce((sum, a) => sum + a.balance, 0), [accounts]);
  const unpaidBillsTotal = useMemo(() => bills.filter((b) => !b.paid).reduce((sum, b) => sum + b.amount, 0), [bills]);
  const realAvailableBalance = totalBankBalance - unpaidBillsTotal;
  const totalSavings = useMemo(() => savingsGoals.reduce((sum, g) => sum + g.saved, 0), [savingsGoals]);
  const monthlyIncome = useMemo(() => personalTx.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0), [personalTx]);
  const monthlyExpense = useMemo(() => personalTx.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0), [personalTx]);

  const categoryExpenseMap = useMemo(() => {
    const map = {};
    for (const tx of personalTx) {
      if (tx.type === 'expense') map[tx.category] = (map[tx.category] || 0) + tx.amount;
    }
    return map;
  }, [personalTx]);

  const pieData = useMemo(() => Object.entries(categoryExpenseMap).map(([name, value]) => ({ name, value })), [categoryExpenseMap]);
  const cashflowChartData = useMemo(() => {
    if (personalTx.length === 0) {
      return [{ day: getTodayLabel(), income: 0, expense: 0 }];
    }
    const byDate = {};
    for (const tx of personalTx) {
      if (!byDate[tx.date]) byDate[tx.date] = { day: tx.date, income: 0, expense: 0 };
      if (tx.type === 'income') byDate[tx.date].income += Math.round(tx.amount / 1000);
      else byDate[tx.date].expense += Math.round(tx.amount / 1000);
    }
    return Object.values(byDate).reverse().slice(-7);
  }, [personalTx]);

  const groupBalances = useMemo(() => (activeGroup ? calculateNetBalances(activeGroup.expenses, activeGroup.settlements) : {}), [activeGroup]);
  const groupTransfers = useMemo(() => simplifyDebts(groupBalances), [groupBalances]);
  const myTotalDongBalance = useMemo(
    () => groups.reduce((sum, g) => sum + (calculateNetBalances(g.expenses, g.settlements)['u-me'] || 0), 0),
    [groups]
  );

  const getGroupMember = (group, uid) => group?.members.find((m) => m.id === uid) || { id: uid, name: 'ناشناس', cardNumber: '' };

  const toggleVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      showToast('مرورگر شما از تبدیل گفتار به متن پشتیبانی نمی‌کند؛ لطفاً تایپ کنید.', 'error');
      return;
    }
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }
    try {
      const recognition = new SpeechRecognition();
      recognition.lang = 'fa-IR';
      recognition.interimResults = false;
      recognition.onstart = () => setIsListening(true);
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setAiInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
      };
      recognition.onerror = () => {
        setIsListening(false);
        showToast('صدایی دریافت نشد؛ لطفاً دوباره تلاش کنید.', 'error');
      };
      recognition.onend = () => setIsListening(false);
      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setIsListening(false);
    }
  };

  const handleSmartParse = async (overrideText) => {
    const text = (overrideText ?? aiInput).trim();
    if (!text) return;
    setIsParsing(true);

    if (DEFAULT_WORKER_URL && activeGroup) {
      try {
        const res = await fetch(DEFAULT_WORKER_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            text,
            groupId: activeGroup.id,
            currentUserId: 'u-me',
            members: activeGroup.members,
          }),
        });
        if (res.ok) {
          const json = await res.json();
          if (json?.success && json?.data) {
            setIsParsing(false);
            setShowSmartModal(false);
            setAiInput('');
            setDraftEntry({
              mode: 'group',
              groupId: activeGroup.id,
              payerId: json.data.payerId || 'u-me',
              totalAmount: json.data.totalAmount || 0,
              category: json.data.category || 'عمومی',
              description: json.data.description || text.slice(0, 48),
              splits: json.data.splits || calculateExactSplits(json.data.totalAmount || 0, activeGroup.members.map((m) => m.id)),
            });
            showToast('تحلیل با Cloudflare Workers AI انجام شد!');
            return;
          }
        }
      } catch {
        // Fallback to local engine
      }
    }

    setTimeout(() => {
      const parsed = parseSmartPersianText(text, activeGroup, accounts);
      setIsParsing(false);
      setShowSmartModal(false);
      setAiInput('');
      setDraftEntry(parsed);
    }, 280);
  };

  const openManualDraft = (mode) => {
    if (mode === 'group' && activeGroup) {
      setDraftEntry({
        mode: 'group',
        groupId: activeGroup.id,
        payerId: 'u-me',
        totalAmount: 200000,
        category: 'غذا',
        description: '',
        splits: calculateExactSplits(200000, activeGroup.members.map((m) => m.id)),
      });
    } else {
      setDraftEntry({
        mode: 'personal',
        type: 'expense',
        accountId: accounts[0]?.id || 'acc-1',
        totalAmount: 150000,
        category: 'غذا',
        description: '',
      });
    }
  };

  const handleConfirmDraft = () => {
    if (!draftEntry || !draftEntry.totalAmount || draftEntry.totalAmount <= 0) {
      showToast('لطفاً مبلغ معتبر وارد کنید.', 'error');
      return;
    }
    if (draftEntry.mode === 'group') {
      const splitsSum = (draftEntry.splits || []).reduce((s, item) => s + (Number(item.shareAmount) || 0), 0);
      if (Math.abs(splitsSum - draftEntry.totalAmount) > 1) {
        showToast('جمع سهم اعضا باید دقیقاً برابر مبلغ کل باشد.', 'error');
        return;
      }
      const newExp = {
        id: `exp-${Date.now()}`,
        payerId: draftEntry.payerId,
        totalAmount: draftEntry.totalAmount,
        category: draftEntry.category || 'عمومی',
        description: draftEntry.description || 'هزینه گروهی',
        date: getTodayLabel(),
        splits: draftEntry.splits,
      };
      setGroups((prev) => prev.map((g) => (g.id === draftEntry.groupId ? { ...g, expenses: [newExp, ...g.expenses] } : g)));
      showToast('هزینه گروهی با موفقیت ثبت شد!');
    } else {
      const newTx = {
        id: `tx-${Date.now()}`,
        type: draftEntry.type || 'expense',
        amount: draftEntry.totalAmount,
        category: draftEntry.category || 'عمومی',
        description: draftEntry.description || (draftEntry.type === 'income' ? 'درآمد جدید' : 'هزینه شخصی'),
        accountId: draftEntry.accountId || accounts[0]?.id,
        date: getTodayLabel(),
      };
      setPersonalTx((prev) => [newTx, ...prev]);
      setAccounts((prev) =>
        prev.map((a) => (a.id === newTx.accountId ? { ...a, balance: a.balance + (newTx.type === 'income' ? newTx.amount : -newTx.amount) } : a))
      );
      showToast('تراکنش شخصی ثبت و موجودی کارت به‌روزرسانی شد!');
    }
    setDraftEntry(null);
  };

  const handleQuickShortcut = (sc) => {
    const newTx = {
      id: `tx-${Date.now()}`,
      type: 'expense',
      amount: sc.amount,
      category: sc.category,
      description: sc.label,
      accountId: accounts[0]?.id || 'acc-1',
      date: getTodayLabel(),
    };
    setPersonalTx((prev) => [newTx, ...prev]);
    setAccounts((prev) => prev.map((a, idx) => (idx === 0 ? { ...a, balance: a.balance - sc.amount } : a)));
    showToast(`${sc.emoji} «${sc.label}» به مبلغ ${formatToman(sc.amount)} تومان ثبت شد!`);
  };

  const handleAddShortcut = () => {
    const amt = parseInt(toEnglishDigits(newScAmount), 10) || 0;
    if (!newScLabel.trim() || amt <= 0) return;
    setShortcuts((prev) => [...prev, { id: `sc-${Date.now()}`, emoji: newScEmoji || '⚡', label: newScLabel.trim(), amount: amt, category: 'عمومی' }]);
    setNewScLabel('');
    setNewScAmount('');
    setShowAddShortcut(false);
    showToast('میانبر جدید اضافه شد.');
  };

  const handleDeleteShortcut = (id) => {
    setShortcuts((prev) => prev.filter((s) => s.id !== id));
    showToast('میانبر حذف شد.', 'info');
  };

  const handleDeletePersonalTx = (tx) => {
    setPersonalTx((prev) => prev.filter((item) => item.id !== tx.id));
    setAccounts((prev) =>
      prev.map((a) => (a.id === tx.accountId ? { ...a, balance: a.balance + (tx.type === 'income' ? -tx.amount : tx.amount) } : a))
    );
    showToast('تراکنش حذف شد و موجودی کارت اصلاح گردید.', 'info');
  };

  const handleSaveBudgetLimit = (category) => {
    const val = parseInt(toEnglishDigits(editingBudgetVal), 10) || 0;
    if (val <= 0) {
      showToast('مبلغ سقف بودجه معتبر نیست.', 'error');
      return;
    }
    setBudgets((prev) => prev.map((b) => (b.category === category ? { ...b, limit: val } : b)));
    setEditingBudgetCat(null);
    setEditingBudgetVal('');
    showToast(`سقف بودجه «${category}» به‌روزرسانی شد.`);
  };

  const handlePayBill = (bill) => {
    if (bill.paid) return;
    setBills((prev) => prev.map((b) => (b.id === bill.id ? { ...b, paid: true } : b)));
    const newTx = {
      id: `tx-${Date.now()}`,
      type: 'expense',
      amount: bill.amount,
      category: 'خرید خونه',
      description: `پرداخت ${bill.title}`,
      accountId: accounts[0]?.id || 'acc-1',
      date: getTodayLabel(),
    };
    setPersonalTx((prev) => [newTx, ...prev]);
    setAccounts((prev) => prev.map((a, idx) => (idx === 0 ? { ...a, balance: a.balance - bill.amount } : a)));
    showToast(`قسط «${bill.title}» پرداخت و از حساب کسر شد.`);
  };

  const handleAddBill = () => {
    const amt = parseInt(toEnglishDigits(newBillAmount), 10) || 0;
    if (!newBillTitle.trim() || amt <= 0) return;
    setBills((prev) => [...prev, { id: `b-${Date.now()}`, title: newBillTitle.trim(), amount: amt, dueDay: newBillDue || 'آخر ماه', paid: false }]);
    setNewBillTitle('');
    setNewBillAmount('');
    setShowAddBill(false);
    showToast('قسط جدید به تقویم اضافه شد.');
  };

  const handleDeleteBill = (id) => {
    setBills((prev) => prev.filter((b) => b.id !== id));
    showToast('قسط از تقویم حذف شد.', 'info');
  };

  const handleDepositGoal = (goalId, depositAmt = 500000) => {
    let completedTitle = '';
    setSavingsGoals((prev) =>
      prev.map((g) => {
        if (g.id !== goalId) return g;
        const nextSaved = Math.min(g.target, g.saved + depositAmt);
        const nextStep = g.totalSteps ? Math.min(g.totalSteps, (g.completedSteps || 0) + 1) : undefined;
        if (nextSaved >= g.target && g.saved < g.target) completedTitle = g.title;
        return {
          ...g,
          saved: nextSaved,
          ...(g.totalSteps ? { completedSteps: nextStep } : {}),
        };
      })
    );
    setAccounts((prev) => prev.map((a, idx) => (idx === 0 ? { ...a, balance: Math.max(0, a.balance - depositAmt) } : a)));
    if (completedTitle) {
      showToast(`🎉 تبریک! هدف «${completedTitle}» با موفقیت ۱۰۰٪ تکمیل شد!`);
    } else {
      showToast(`${formatToman(depositAmt)} تومان به قلک واریز شد!`);
    }
  };

  const handleStartChallenge = (tpl) => {
    if (savingsGoals.some((g) => g.title === tpl.title)) {
      showToast(`«${tpl.title}» از قبل در قلک‌های شما فعال است.`, 'info');
      setShowChallengeModal(false);
      return;
    }
    setSavingsGoals((prev) => [
      {
        id: `ch-${Date.now()}`,
        emoji: tpl.emoji,
        title: tpl.title,
        saved: 0,
        target: tpl.target,
        stepAmount: tpl.stepAmount,
        totalSteps: tpl.totalSteps,
        completedSteps: 0,
        stepLabel: tpl.stepLabel,
        isChallenge: true,
      },
      ...prev,
    ]);
    setShowChallengeModal(false);
    showToast(`${tpl.emoji} «${tpl.title}» شروع شد! اولین تیک را امروز بزنید.`);
  };

  const handleAddGoal = () => {
    const target = parseInt(toEnglishDigits(newGoalTarget), 10) || 0;
    if (!newGoalTitle.trim() || target <= 0) return;
    setSavingsGoals((prev) => [...prev, { id: `g-${Date.now()}`, emoji: '🎯', title: newGoalTitle.trim(), saved: 0, target }]);
    setNewGoalTitle('');
    setNewGoalTarget('');
    setShowAddGoal(false);
    showToast('قلک پس‌انداز جدید ساخته شد.');
  };

  const handleDeleteGoal = (id) => {
    setSavingsGoals((prev) => prev.filter((g) => g.id !== id));
    showToast('قلک پس‌انداز حذف شد.', 'info');
  };

  const handleAddGroup = () => {
    const tpl = GROUP_TEMPLATES.find((t) => t.id === selectedGroupTemplateId);
    const title = newGroupName.trim() || tpl?.defaultTitle || '';
    if (!title) return;
    const grp = {
      id: `grp-${Date.now()}`,
      name: title,
      emoji: tpl?.emoji || '✨',
      templateId: tpl?.id || '',
      presets: tpl?.presets || [],
      members: [{ id: 'u-me', name: 'خودم', cardNumber: '۶۲۱۹-۸۶۱۹-۴۴۱۰-۱۲۳۴', bankName: 'بلوبانک' }],
      expenses: [],
      settlements: [],
    };
    setGroups((prev) => [...prev, grp]);
    setActiveGroupId(grp.id);
    setNewGroupName('');
    setShowAddGroupModal(false);
    showToast(`گروه «${grp.name}» با قالب ${tpl?.name || 'سفارشی'} ساخته شد.`);
  };

  const openNewContactModal = () => {
    setEditingContactId(null);
    setContactName('');
    setContactCard('');
    setContactBank('');
    setContactCustomBank('');
    setContactPhone('');
    setContactNote('');
    setShowContactModal(true);
  };

  const openEditContactModal = (c) => {
    const knownBank = IRAN_BANKS.some((b) => b.name === c.bankName);
    setEditingContactId(c.id);
    setContactName(c.name || '');
    setContactCard(c.cardNumber || '');
    setContactBank(c.bankName ? (knownBank ? c.bankName : CUSTOM_BANK_VALUE) : '');
    setContactCustomBank(c.bankName && !knownBank ? c.bankName : '');
    setContactPhone(c.phone || '');
    setContactNote(c.note || '');
    setShowContactModal(true);
  };

  const handleSaveContact = () => {
    const name = contactName.trim();
    if (!name) {
      showToast('لطفاً نام مخاطب را وارد کنید.', 'error');
      return;
    }
    const cleanCard = formatCardDigits(contactCard);
    const resolvedBank =
      contactBank === CUSTOM_BANK_VALUE
        ? contactCustomBank.trim()
        : contactBank.trim() || detectBankFromCard(cleanCard);

    if (editingContactId) {
      setContacts((prev) =>
        prev.map((c) =>
          c.id === editingContactId
            ? {
                ...c,
                name,
                cardNumber: cleanCard,
                bankName: resolvedBank,
                phone: toEnglishDigits(contactPhone).trim(),
                note: contactNote.trim(),
              }
            : c
        )
      );
      showToast(`اطلاعات «${name}» به‌روزرسانی شد.`);
    } else {
      const newC = {
        id: `c-${Date.now()}`,
        name,
        cardNumber: cleanCard,
        bankName: resolvedBank,
        phone: toEnglishDigits(contactPhone).trim(),
        note: contactNote.trim(),
      };
      setContacts((prev) => [newC, ...prev]);
      showToast(`«${name}» به دفترچه مخاطبین اضافه شد.`);
    }
    setShowContactModal(false);
  };

  const handleDeleteContact = (c) => {
    setContacts((prev) => prev.filter((item) => item.id !== c.id));
    showToast(`«${c.name}» از دفترچه مخاطبین حذف شد.`, 'info');
  };

  const handleAddContactToActiveGroup = (c) => {
    if (!activeGroup) return;
    if (activeGroup.members.some((m) => m.name === c.name)) {
      showToast(`«${c.name}» از قبل در گروه «${activeGroup.name}» هست.`, 'info');
      return;
    }
    const member = {
      id: `u-${Date.now()}`,
      name: c.name,
      cardNumber: c.cardNumber || 'ثبت نشده',
      bankName: c.bankName || '',
    };
    setGroups((prev) =>
      prev.map((g) => (g.id === activeGroup.id ? { ...g, members: [...g.members, member] } : g))
    );
    showToast(`«${c.name}» به گروه «${activeGroup.name}» اضافه شد.`);
  };

  const handleAddMember = () => {
    if (!newMemberName.trim() || !activeGroup) return;
    const cleanCard = formatCardDigits(newMemberCard);
    const resolvedBank =
      newMemberBank === CUSTOM_BANK_VALUE
        ? newMemberCustomBank.trim()
        : newMemberBank.trim() || detectBankFromCard(cleanCard);
    const memberName = newMemberName.trim();
    const member = {
      id: `u-${Date.now()}`,
      name: memberName,
      cardNumber: cleanCard || 'ثبت نشده',
      bankName: resolvedBank,
    };
    setGroups((prev) => prev.map((g) => (g.id === activeGroup.id ? { ...g, members: [...g.members, member] } : g)));
    if (saveMemberToContacts && !contacts.some((c) => c.name === memberName)) {
      setContacts((prev) => [
        {
          id: `c-${Date.now()}`,
          name: memberName,
          cardNumber: cleanCard,
          bankName: resolvedBank,
          phone: '',
          note: `افزوده‌شده از گروه ${activeGroup.name}`,
        },
        ...prev,
      ]);
    }
    setNewMemberName('');
    setNewMemberCard('');
    setNewMemberBank('');
    setNewMemberCustomBank('');
    setShowAddMemberModal(false);
    showToast(`${member.name} به گروه اضافه شد.`);
  };

  const handleDeleteGroupExpense = (expId) => {
    if (!activeGroup) return;
    setGroups((prev) => prev.map((g) => (g.id === activeGroup.id ? { ...g, expenses: g.expenses.filter((e) => e.id !== expId) } : g)));
    showToast('هزینه گروهی حذف شد.', 'info');
  };

  const handleSettleTransfer = (transfer) => {
    if (!activeGroup) return;
    const st = { id: `st-${Date.now()}`, fromUserId: transfer.from, toUserId: transfer.to, amount: transfer.amount, date: getTodayLabel() };
    setGroups((prev) => prev.map((g) => (g.id === activeGroup.id ? { ...g, settlements: [st, ...g.settlements] } : g)));
    showToast('تسویه حساب ثبت و بدهی صاف شد!');
  };

  const generateSettlementReportText = () => {
    if (!activeGroup) return '';
    const totalSpent = activeGroup.expenses.reduce((s, e) => s + e.totalAmount, 0);
    const lines = [
      `📊 گزارش تسویه حساب گروه «${activeGroup.name}»`,
      `💰 مجموع هزینه‌ها: ${formatToman(totalSpent)} تومان`,
      '────────────────────',
    ];
    if (groupTransfers.length === 0) lines.push('✅ همه حساب‌ها کاملاً تسویه و صاف است!');
    else {
      lines.push('💳 لیست بهینه کارت‌به‌کارت‌ها:');
      for (const tr of groupTransfers) {
        const fromM = getGroupMember(activeGroup, tr.from);
        const toM = getGroupMember(activeGroup, tr.to);
        lines.push(`• ${fromM.name} ⬅️ ${toM.name}: ${formatToman(tr.amount)} تومان`);
        if (toM.cardNumber && toM.cardNumber !== 'ثبت نشده') {
          const bankLabel = toM.bankName ? ` (${toM.bankName})` : '';
          lines.push(`  شماره کارت ${toM.name}${bankLabel}: ${toM.cardNumber}`);
        }
      }
    }
    lines.push('────────────────────');
    lines.push('ساخته‌شده با دونگ‌گو (DONG-GO) • محصولی از تانجی (TANGIE)');
    return lines.join('\n');
  };

  const copyToClipboard = async (text, msg = 'کپی شد!') => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(msg);
    } catch {
      showToast('امکان کپی خودکار نبود؛ متن را دستی انتخاب کنید.', 'info');
    }
  };

  const openOcrModal = () => {
    if (!activeGroup) return;
    const allIds = activeGroup.members.map((m) => m.id);
    const initSel = {};
    for (const item of ocrItems) initSel[item.id] = allIds;
    setOcrSelections(initSel);
    setShowOcrModal(true);
  };

  const toggleOcrMember = (itemId, uid) => {
    setOcrSelections((prev) => {
      const curr = prev[itemId] || [];
      return { ...prev, [itemId]: curr.includes(uid) ? curr.filter((id) => id !== uid) : [...curr, uid] };
    });
  };

  const handleSaveOcrExpense = () => {
    if (!activeGroup || ocrItems.length === 0) return;
    const shares = {};
    let totalAmount = 0;
    for (const item of ocrItems) {
      const selected = ocrSelections[item.id] || [];
      if (selected.length === 0) continue;
      totalAmount += item.price;
      const base = Math.floor(item.price / selected.length);
      let rem = item.price - base * selected.length;
      for (const uid of selected) {
        const extra = rem > 0 ? 1 : 0;
        if (rem > 0) rem -= 1;
        shares[uid] = (shares[uid] || 0) + base + extra;
      }
    }
    if (totalAmount <= 0) {
      showToast('حداقل یک نفر را برای اقلام انتخاب کنید.', 'error');
      return;
    }
    const newExp = {
      id: `exp-ocr-${Date.now()}`,
      payerId: 'u-me',
      totalAmount,
      category: 'غذا',
      description: 'فاکتور اسکن‌شده رستوران (OCR)',
      date: getTodayLabel(),
      splits: Object.entries(shares).map(([userId, shareAmount]) => ({ userId, shareAmount })),
    };
    setGroups((prev) => prev.map((g) => (g.id === activeGroup.id ? { ...g, expenses: [newExp, ...g.expenses] } : g)));
    setShowOcrModal(false);
    showToast('فاکتور اسکن‌شده با تقسیم دقیق اقلام ثبت شد!');
  };

  const triggerBankNotifSim = () => {
    setBankNotifBanner({
      bank: 'بلوبانک',
      type: 'expense',
      amount: 425000,
      description: 'خرید از رستوران ارکیده (کارت بلوبانک)',
    });
  };

  const saveBankEvent = (ev, targetMode) => {
    if (targetMode === 'group' && activeGroup) {
      setDraftEntry({
        mode: 'group',
        groupId: activeGroup.id,
        payerId: 'u-me',
        totalAmount: ev.amount,
        category: 'غذا',
        description: ev.description,
        splits: calculateExactSplits(ev.amount, activeGroup.members.map((m) => m.id)),
      });
    } else {
      const newTx = {
        id: `tx-bank-${Date.now()}`,
        type: ev.type,
        amount: ev.amount,
        category: 'عمومی',
        description: ev.description,
        accountId: accounts[0]?.id || 'acc-1',
        date: getTodayLabel(),
      };
      setPersonalTx((prev) => [newTx, ...prev]);
      setAccounts((prev) =>
        prev.map((a, idx) => (idx === 0 ? { ...a, balance: a.balance + (ev.type === 'income' ? ev.amount : -ev.amount) } : a))
      );
      showToast('تراکنش بانکی در مالی شخصی ثبت شد!');
    }
    setBankNotifBanner(null);
    setParsedSms(null);
    setSmsText('');
  };

  const handleSendChat = (overrideQ) => {
    const q = (overrideQ ?? chatInput).trim();
    if (!q) return;
    setChatMessages((prev) => [...prev, { role: 'user', text: q }]);
    setChatInput('');
    setChatLoading(true);
    setTimeout(() => {
      let answer = '';
      if (/موجودی|چقدر پول/.test(q)) {
        answer = `موجودی کل کارت‌های شما ${formatToman(totalBankBalance)} تومان است. با کسر ${formatToman(unpaidBillsTotal)} تومان اقساط باقی‌مانده، موجودی واقعی قابل خرج شما ${formatToman(realAvailableBalance)} تومان می‌باشد.`;
      } else if (/بدهکار|طلبکار|دونگ|تسویه/.test(q)) {
        answer =
          myTotalDongBalance >= 0
            ? `در مجموع تمام گروه‌ها شما ${formatToman(myTotalDongBalance)} تومان طلبکار هستید.`
            : `در مجموع تمام گروه‌ها شما ${formatToman(Math.abs(myTotalDongBalance))} تومان بدهکار هستید.`;
      } else if (/بیشترین|خرج|دسته‌بندی/.test(q)) {
        const sorted = Object.entries(categoryExpenseMap).sort((a, b) => b[1] - a[1]);
        answer =
          sorted.length > 0
            ? `بیشترین هزینه شخصی شما در دسته «${sorted[0][0]}» به مبلغ ${formatToman(sorted[0][1])} تومان بوده است. کل هزینه این ماه شما ${formatToman(monthlyExpense)} تومان است.`
            : 'هنوز هزینه شخصی ثبت نشده است.';
      } else {
        answer = `خلاصه وضعیت شما در دونگ‌گو: موجودی واقعی ${formatToman(realAvailableBalance)} تومان، مجموع قلک‌ها ${formatToman(totalSavings)} تومان و هزینه این ماه ${formatToman(monthlyExpense)} تومان است.`;
      }
      setChatMessages((prev) => [...prev, { role: 'assistant', text: answer }]);
      setChatLoading(false);
    }, 350);
  };

  const handleExportPersonalCsv = () => {
    const header = 'تاریخ,نوع,دسته‌بندی,شرح,مبلغ (تومان)\n';
    const rows = personalTx.map((t) => `${t.date},${t.type === 'income' ? 'درآمد' : 'هزینه'},${t.category},"${t.description}",${t.amount}`).join('\n');
    downloadFile('\uFEFF' + header + rows, 'donggo-personal-transactions.csv', 'text/csv;charset=utf-8;');
    showToast('فایل اکسل تراکنش‌های شخصی دانلود شد.');
  };

  const handleExportGroupsCsv = () => {
    const header = 'گروه,تاریخ,پرداخت‌کننده,دسته‌بندی,شرح,مبلغ کل (تومان)\n';
    const rows = groups
      .flatMap((g) => g.expenses.map((e) => `"${g.name}",${e.date},"${getGroupMember(g, e.payerId).name}",${e.category},"${e.description}",${e.totalAmount}`))
      .join('\n');
    downloadFile('\uFEFF' + header + rows, 'donggo-group-expenses.csv', 'text/csv;charset=utf-8;');
    showToast('فایل اکسل هزینه‌های گروه‌ها دانلود شد.');
  };

  const handleDownloadJsonBackup = () => {
    const data = JSON.stringify({ accounts, personalTx, shortcuts, budgets, bills, savingsGoals, groups, contacts, activeGroupId, themeId }, null, 2);
    downloadFile(data, 'donggo-backup.json', 'application/json');
    showToast('فایل بکاپ کامل JSON دانلود شد.');
  };

  const handleRestoreJsonBackup = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (parsed.accounts) setAccounts(parsed.accounts);
        if (parsed.personalTx) setPersonalTx(parsed.personalTx);
        if (parsed.shortcuts) setShortcuts(parsed.shortcuts);
        if (parsed.budgets) setBudgets(parsed.budgets);
        if (parsed.bills) setBills(parsed.bills);
        if (parsed.savingsGoals) setSavingsGoals(parsed.savingsGoals);
        if (parsed.groups) setGroups(parsed.groups);
        if (parsed.contacts) setContacts(parsed.contacts);
        if (parsed.activeGroupId) setActiveGroupId(parsed.activeGroupId);
        if (parsed.themeId && THEMES[parsed.themeId]) setThemeId(parsed.themeId);
        showToast('اطلاعات از فایل بکاپ با موفقیت بازیابی شد!');
      } catch {
        showToast('فایل بکاپ معتبر نیست.', 'error');
      }
    };
    reader.readAsText(file);
  };

  const handleResetDemo = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setAccounts(DEMO_ACCOUNTS);
    setPersonalTx(DEMO_PERSONAL_TX);
    setShortcuts(DEMO_SHORTCUTS);
    setBudgets(DEMO_BUDGETS);
    setBills(DEMO_BILLS);
    setSavingsGoals(DEMO_GOALS);
    setGroups(DEMO_GROUPS);
    setContacts(DEMO_CONTACTS);
    setActiveGroupId('');
    setAppPin('');
    setAppPattern('');
    setLockType('none');
    setPrivacyMode(false);
    setThemeId('modern');
    showToast('تمام داده‌ها پاک و به حالت اولیه بازنشانی شد.', 'info');
  };

  if (isLocked && hasActiveLock) {
    return (
      <div dir="rtl" className="min-h-screen bg-[#0F172A] text-white flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-xs text-center space-y-5">
          <div className="flex flex-col items-center">
            <AppProductLogo variant="dark" className="w-16 h-16 drop-shadow-xl" />
            <h1 className="text-xl font-black mt-3">دونگ‌گو</h1>
            <p className="text-xs text-slate-400 mt-1.5">
              {lockType === 'pattern' ? 'الگوی امنیتی خود را رسم کنید' : 'رمز ۴ رقمی خود را وارد کنید'}
            </p>
          </div>

          {lockType === 'pattern' ? (
            <div className="space-y-3">
              <PatternLock
                dark
                error={lockError}
                onComplete={(pat) => {
                  if (pat === appPattern) {
                    setLockError(false);
                    setIsLocked(false);
                  } else {
                    setLockError(true);
                    setTimeout(() => setLockError(false), 600);
                  }
                }}
              />
              {lockError && <div className="text-xs font-bold text-rose-400">الگو اشتباه است؛ دوباره تلاش کنید.</div>}
            </div>
          ) : (
            <div className="space-y-3">
              <input
                type="password"
                maxLength={4}
                value={pinInput}
                onChange={(e) => {
                  const v = toEnglishDigits(e.target.value).replace(/\D/g, '');
                  setPinInput(v);
                  if (v === appPin) {
                    setLockError(false);
                    setIsLocked(false);
                    setPinInput('');
                  } else if (v.length === 4) {
                    setLockError(true);
                    setTimeout(() => {
                      setPinInput('');
                      setLockError(false);
                    }, 500);
                  }
                }}
                placeholder="••••"
                className={`w-full text-center tracking-[0.8em] text-2xl font-black bg-slate-800 border rounded-2xl py-3.5 focus:outline-none ${
                  lockError ? 'border-rose-500 text-rose-400' : 'border-slate-700 focus:border-orange-500'
                }`}
              />
              {lockError && <div className="text-xs font-bold text-rose-400">رمز اشتباه است.</div>}
              <button
                onClick={() => {
                  if (pinInput === appPin) {
                    setIsLocked(false);
                    setPinInput('');
                  } else {
                    setLockError(true);
                    setPinInput('');
                    setTimeout(() => setLockError(false), 500);
                  }
                }}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-2xl text-sm"
              >
                باز کردن قفل
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  const navItems = [
    { id: 'dashboard', label: 'داشبورد', icon: LayoutGrid },
    { id: 'groups', label: 'دونگ‌ها', icon: Users },
    { id: 'finance', label: 'مالی و قلک', icon: CreditCard },
    { id: 'contacts', label: 'مخاطبین', icon: BookUser },
    { id: 'autobanks', label: 'نوتیف بانکی', icon: ScanLine },
    { id: 'settings', label: 'تنظیمات', icon: SlidersHorizontal },
  ];

  const filteredContacts = useMemo(() => {
    const q = toEnglishDigits(contactSearch).trim().toLowerCase();
    if (!q) return contacts;
    return contacts.filter((c) => {
      const hay = `${c.name} ${c.bankName || ''} ${toEnglishDigits(c.cardNumber || '')} ${c.phone || ''} ${c.note || ''}`.toLowerCase();
      return hay.includes(q);
    });
  }, [contacts, contactSearch]);

  return (
    <div dir="rtl" className={`min-h-screen ${theme.pageBg} ${theme.textMain} transition-colors duration-300 pb-24 lg:pb-0`}>

      {toast && (
        <div
          className={`fixed top-5 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl shadow-xl text-xs font-bold flex items-center gap-2 ${
            toast.type === 'error' ? 'bg-rose-600 text-white' : toast.type === 'info' ? 'bg-slate-800 text-white' : 'bg-emerald-600 text-white'
          }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toast.msg}</span>
        </div>
      )}

      {bankNotifBanner && (
        <div className="fixed top-4 left-4 right-4 max-w-md mx-auto z-50 bg-slate-900 text-white border border-orange-500/40 rounded-3xl p-4 shadow-2xl">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-orange-500/20 text-orange-400 flex items-center justify-center shrink-0">
                <Bell className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-extrabold text-orange-300">دونگ‌گو • نوتیفیکیشن بانکی اندروید</span>
                <p className="text-sm font-bold mt-0.5">{bankNotifBanner.description}</p>
                <p className="text-xs text-slate-300 mt-0.5">
                  مبلغ: <span className="font-black text-emerald-400">{formatToman(bankNotifBanner.amount)} تومان</span>
                </p>
              </div>
            </div>
            <button onClick={() => setBankNotifBanner(null)} className="text-slate-400 hover:text-white"><X className="w-4 h-4" /></button>
          </div>
          <div className="flex gap-2 mt-3">
            <button onClick={() => saveBankEvent(bankNotifBanner, 'personal')} className="flex-1 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold py-2 rounded-xl">ثبت در مالی شخصی</button>
            <button onClick={() => saveBankEvent(bankNotifBanner, 'group')} className="flex-1 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold py-2 rounded-xl">تقسیم در دونگ گروه</button>
          </div>
        </div>
      )}

      <div className="flex min-h-screen">
        <aside
          className={`hidden lg:flex flex-col justify-between shrink-0 sticky top-0 h-screen transition-all duration-300 ease-in-out ${
            sidebarCollapsed ? 'w-[76px] px-2.5 py-4' : 'w-64 px-4 py-5'
          } ${theme.sidebarBg}`}
        >
          <div className="space-y-5">
            <button
              type="button"
              onClick={() => setSidebarCollapsed((v) => !v)}
              title={sidebarCollapsed ? 'باز کردن منو' : 'بستن منو'}
              aria-label={sidebarCollapsed ? 'باز کردن منو' : 'بستن منو'}
              className={`w-full flex items-center ${sidebarCollapsed ? 'justify-center' : 'gap-3 px-1'} py-1 rounded-2xl text-right transition group`}
            >
              <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${theme.logoBox}`}>
                <AppProductLogo variant={isDark ? 'dark' : 'light'} className="w-10 h-10" />
              </div>
              {!sidebarCollapsed && (
                <div className="min-w-0">
                  <div className={`text-lg font-black leading-tight ${theme.textMain}`}>دونگ‌گو</div>
                  <div className={`text-[11px] ${theme.textMuted} font-medium mt-0.5 truncate`}>
                    {isCatTheme ? 'نسخه گربه‌ای تانجی' : 'دونگ و مالی هوشمند'}
                  </div>
                </div>
              )}
            </button>

            <button
              type="button"
              onClick={() => setShowSmartModal(true)}
              title="ثبت هوشمند با صدا یا متن"
              className={`w-full ${theme.primaryBtn} ${sidebarCollapsed ? 'h-11 px-0' : 'py-3 px-4'} rounded-2xl font-extrabold text-sm flex items-center justify-center gap-2 transition active:scale-95`}
            >
              <SmartWaveIcon className="w-5 h-5 shrink-0" />
              {!sidebarCollapsed && <span>ثبت هوشمند</span>}
            </button>

            <nav className="space-y-1">
              {navItems.slice(0, 4).map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    title={item.label}
                    className={`w-full relative flex items-center ${sidebarCollapsed ? 'justify-center h-11 px-0' : 'gap-3 px-3.5 py-2.5'} rounded-xl text-[13px] transition ${active ? theme.navActive : `${theme.navIdle} font-semibold`}`}
                  >
                    {active && !sidebarCollapsed && (
                      <span className="absolute right-0 top-2 bottom-2 w-1 rounded-l-full bg-orange-500" />
                    )}
                    <Icon className="w-[18px] h-[18px] shrink-0" />
                    {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                  </button>
                );
              })}

              <div className={`my-3 border-t ${theme.border}`} />

              {navItems.slice(4).map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    title={item.label}
                    className={`w-full relative flex items-center ${sidebarCollapsed ? 'justify-center h-11 px-0' : 'gap-3 px-3.5 py-2.5'} rounded-xl text-[13px] transition ${active ? theme.navActive : `${theme.navIdle} font-semibold`}`}
                  >
                    {active && !sidebarCollapsed && (
                      <span className="absolute right-0 top-2 bottom-2 w-1 rounded-l-full bg-orange-500" />
                    )}
                    <Icon className="w-[18px] h-[18px] shrink-0" />
                    {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                  </button>
                );
              })}
            </nav>
          </div>

          <button
            type="button"
            onClick={() => (authUser ? setActiveTab('settings') : setShowAuthModal(true))}
            className={`${sidebarCollapsed ? 'p-2 justify-center' : 'p-3 gap-2.5'} rounded-2xl ${theme.subCard} w-full flex items-center text-right transition hover:border-orange-400`}
            title={authUser ? `حساب کاربری: ${authUser.username}` : 'ورود / ساخت حساب کاربری'}
          >
            <div className="w-8 h-8 rounded-xl bg-orange-500/15 text-orange-500 flex items-center justify-center shrink-0">
              <UserCircle2 className="w-5 h-5" />
            </div>
            {!sidebarCollapsed && (
              <div className="min-w-0">
                <div className={`text-xs font-black ${theme.textMain} truncate`}>
                  {authUser ? authUser.username : 'ورود / ساخت حساب'}
                </div>
                <div className={`text-[10px] ${theme.textMuted} truncate`}>
                  {authUser ? (syncStatus === 'syncing' ? 'در حال ذخیره...' : 'همگام‌سازی ابری فعال') : 'ذخیره اطلاعات روی حساب'}
                </div>
              </div>
            )}
          </button>
        </aside>

        <div className="flex-1 flex flex-col min-w-0">
          <header className={`sticky top-0 z-30 px-4 lg:px-8 py-3 flex items-center justify-between gap-3 ${theme.headerBg}`}>
            <div className="flex items-center gap-2.5 lg:hidden min-w-0">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${theme.logoBox}`}>
                <AppProductLogo variant={isDark ? 'dark' : 'light'} className="w-9 h-9" />
              </div>
              <div className="min-w-0">
                <h1 className={`text-sm font-black leading-tight ${theme.textMain} truncate`}>دونگ‌گو</h1>
                <p className={`text-[10px] ${theme.textMuted} font-medium truncate`}>{navItems.find((i) => i.id === activeTab)?.label}</p>
              </div>
            </div>

            <div className="hidden lg:flex items-center gap-3">
              <h2 className={`text-base font-black ${theme.textMain}`}>{navItems.find((i) => i.id === activeTab)?.label}</h2>
              <span className={`text-xs px-2.5 py-1 rounded-full ${theme.accentSoft} font-bold`}>امروز: {getTodayLabel()}</span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {isCatTheme && <TangieMinimalCatBadge privacyMode={privacyMode} className="w-9 h-9 hidden sm:flex" />}
              <button onClick={() => setPrivacyMode((p) => !p)} title="حالت حریم خصوصی" className={`w-9 h-9 rounded-xl ${theme.secondaryBtn} flex items-center justify-center transition`}>
                {privacyMode ? <EyeOff className="w-4 h-4 text-orange-500" /> : <Eye className="w-4 h-4" />}
              </button>
              <button onClick={() => setShowThemeModal(true)} title="تغییر تم" className={`w-9 h-9 rounded-xl ${theme.secondaryBtn} flex items-center justify-center transition`}>
                <Palette className="w-4 h-4" />
              </button>
              <button onClick={() => setShowChatDrawer(true)} title="چت هوشمند" className={`h-9 px-2.5 sm:px-3 rounded-xl ${theme.secondaryBtn} transition flex items-center gap-1.5`}>
                <MessagesSquare className="w-4 h-4 text-orange-500" />
                <span className="hidden sm:inline text-xs font-bold">دستیار هوشمند</span>
              </button>
            </div>
          </header>

          <main className="p-4 lg:p-8 max-w-6xl w-full mx-auto space-y-6">
            {activeTab === 'dashboard' && (
              <div className="space-y-6">
                <div className={`relative ${isCatTheme ? 'mt-11' : ''}`}>
                  {isCatTheme && <SleepingCatOnCard privacyMode={privacyMode} />}
                  <div className={`${theme.heroCard} p-6 relative overflow-hidden`}>
                    {isCatTheme && (
                      <div
                        className="pointer-events-none absolute -bottom-6 -left-6 w-36 h-36 rounded-full bg-orange-300/15 blur-2xl"
                        aria-hidden="true"
                      />
                    )}
                    <div className="flex flex-wrap items-center justify-between gap-4 relative z-10">
                      <div>
                      <div className="text-xs opacity-80 font-bold flex items-center gap-1.5"><Wallet className="w-4 h-4" /><span>موجودی واقعی قابل خرج (پس از کسر اقساط ماه)</span></div>
                      <div className="text-3xl sm:text-4xl font-black mt-2 tracking-tight">{showMoney(realAvailableBalance)} <span className="text-sm font-bold opacity-80">تومان</span></div>
                      <div className="text-xs opacity-80 mt-2">موجودی کل کارت‌ها: {showMoney(totalBankBalance)} ت • اقساط باقی‌مانده: {showMoney(unpaidBillsTotal)} ت</div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button onClick={() => setShowSmartModal(true)} className="bg-white text-slate-900 hover:bg-orange-50 font-black text-xs px-4 py-3 rounded-2xl flex items-center gap-2 shadow"><SmartWaveIcon className="w-4 h-4 text-orange-500" /><span>ثبت صوتی / متنی</span></button>
                      <button onClick={() => openManualDraft('personal')} className="bg-white/15 hover:bg-white/25 text-white font-bold text-xs px-4 py-3 rounded-2xl flex items-center gap-1.5 backdrop-blur"><Plus className="w-4 h-4" /><span>ثبت دستی</span></button>
                      <button onClick={() => { setWrappedSlide(0); setShowWrappedModal(true); }} className="bg-amber-400/20 hover:bg-amber-400/30 border border-amber-300/30 text-amber-100 font-bold text-xs px-4 py-3 rounded-2xl flex items-center gap-1.5 backdrop-blur"><Sparkles className="w-4 h-4 text-amber-300" /><span>گزارش ماهانه من</span></button>
                    </div>
                  </div>
                </div>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                  <div className={`${theme.card} p-4`}><div className="flex items-center justify-between text-xs text-emerald-500 font-bold"><span>درآمد ماه</span><TrendingUp className="w-4 h-4" /></div><div className={`text-lg font-black mt-2 ${theme.textMain}`}>{showMoney(monthlyIncome)} ت</div></div>
                  <div className={`${theme.card} p-4`}><div className="flex items-center justify-between text-xs text-rose-500 font-bold"><span>هزینه ماه</span><TrendingDown className="w-4 h-4" /></div><div className={`text-lg font-black mt-2 ${theme.textMain}`}>{showMoney(monthlyExpense)} ت</div></div>
                  <div className={`${theme.card} p-4`}><div className="flex items-center justify-between text-xs text-orange-500 font-bold"><span>مجموع قلک‌ها</span><PiggyBank className="w-4 h-4" /></div><div className={`text-lg font-black mt-2 ${theme.textMain}`}>{showMoney(totalSavings)} ت</div></div>
                  <div className={`${theme.card} p-4`}><div className="flex items-center justify-between text-xs text-blue-500 font-bold"><span>تراز کل دونگ‌ها</span><Users className="w-4 h-4" /></div><div className={`text-lg font-black mt-2 ${myTotalDongBalance >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>{privacyMode ? '••••••' : `${myTotalDongBalance >= 0 ? '+' : ''}${formatToman(myTotalDongBalance)} ت`}</div></div>
                </div>

                <div className={`${theme.card} p-5 space-y-3`}>
                  <div className="flex items-center justify-between">
                    <h3 className={`text-sm font-black ${theme.textMain}`}>ثبت سریع خرج‌های پرتکرار (یک لمس)</h3>
                    <button onClick={() => setShowAddShortcut((v) => !v)} className={`text-xs font-bold px-3 py-1.5 rounded-xl ${theme.accentSoft} flex items-center gap-1`}><Plus className="w-3.5 h-3.5" /><span>میانبر جدید</span></button>
                  </div>
                  {showAddShortcut && (
                    <div className={`p-3 rounded-2xl ${theme.subCard} flex flex-wrap gap-2`}>
                      <input value={newScEmoji} onChange={(e) => setNewScEmoji(e.target.value)} className={`w-12 text-center ${theme.input} rounded-xl px-2 py-2 text-sm`} placeholder="☕" />
                      <input value={newScLabel} onChange={(e) => setNewScLabel(e.target.value)} className={`flex-1 min-w-[120px] ${theme.input} rounded-xl px-3 py-2 text-xs`} placeholder="عنوان (مثلاً باشگاه)" />
                      <input type="number" value={newScAmount} onChange={(e) => setNewScAmount(e.target.value)} className={`w-32 ${theme.input} rounded-xl px-3 py-2 text-xs`} placeholder="مبلغ (تومان)" />
                      <button onClick={handleAddShortcut} className={`${theme.primaryBtn} text-xs font-bold px-4 py-2 rounded-xl`}>افزودن</button>
                    </div>
                  )}
                  <div className="flex flex-wrap gap-2.5">
                    {shortcuts.map((sc) => (
                      <div key={sc.id} className="relative group">
                        <button onClick={() => handleQuickShortcut(sc)} className={`flex items-center gap-2 px-3.5 py-2.5 rounded-2xl transition active:scale-95 ${theme.subCard}`}>
                          <span className="text-lg">{sc.emoji}</span>
                          <div className="text-right">
                            <div className={`text-xs font-bold ${theme.textMain}`}>{sc.label}</div>
                            <div className="text-[10px] font-extrabold text-orange-500">{showMoney(sc.amount)} ت</div>
                          </div>
                        </button>
                        <button onClick={(e) => { e.stopPropagation(); handleDeleteShortcut(sc.id); }} className="opacity-0 group-hover:opacity-100 transition absolute -top-1.5 -left-1.5 w-5 h-5 rounded-full bg-rose-500 text-white flex items-center justify-center shadow"><X className="w-3 h-3" /></button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                  <div className={`${theme.card} p-5 lg:col-span-2`}>
                    <h3 className={`text-sm font-black ${theme.textMain} mb-4`}>روند گردش مالی (هزار تومان)</h3>
                    <div className="h-56 w-full" dir="ltr">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={cashflowChartData}>
                          <defs><linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#F97316" stopOpacity={0.35} /><stop offset="95%" stopColor="#F97316" stopOpacity={0} /></linearGradient></defs>
                          <XAxis dataKey="day" stroke={isDark ? '#94A3B8' : '#64748B'} fontSize={11} />
                          <YAxis stroke={isDark ? '#94A3B8' : '#64748B'} fontSize={11} />
                          <Tooltip />
                          <Area type="monotone" dataKey="expense" name="هزینه" stroke="#F97316" fill="url(#expGrad)" strokeWidth={2.5} />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  <div className={`${theme.card} p-5`}>
                    <h3 className={`text-sm font-black ${theme.textMain} mb-4`}>تفکیک دسته‌بندی هزینه‌ها</h3>
                    <div className="h-48 w-full" dir="ltr">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={42} outerRadius={72} paddingAngle={4}>
                            {pieData.map((_, idx) => <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />)}
                          </Pie>
                          <Tooltip formatter={(val) => `${formatToman(val)} تومان`} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="flex flex-wrap gap-2 justify-center mt-2">
                      {pieData.map((entry, idx) => (
                        <span key={entry.name} className="text-[11px] flex items-center gap-1 font-bold">
                          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: PIE_COLORS[idx % PIE_COLORS.length] }} />
                          <span>{entry.name}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'groups' && !activeGroup && (
              <div className={`${theme.card} p-10 text-center space-y-4`}>
                <div className="text-4xl">🤝</div>
                <h3 className={`text-base font-black ${theme.textMain}`}>هنوز گروه دونگی ساخته نشده</h3>
                <p className={`text-xs ${theme.textMuted} max-w-sm mx-auto leading-relaxed`}>
                  اولین گروه خودتان را با قالب آماده (سفر، هم‌خانه، دانشگاه، شرکت یا تولد) بسازید تا هزینه‌ها را با صدا یا متن ثبت و به‌سادگی تسویه کنید.
                </p>
                <button
                  onClick={() => setShowAddGroupModal(true)}
                  className={`${theme.primaryBtn} text-xs font-black px-5 py-3 rounded-2xl inline-flex items-center gap-2`}
                >
                  <FolderPlus className="w-4 h-4" />
                  <span>ساخت اولین گروه دونگ</span>
                </button>
              </div>
            )}

            {activeTab === 'groups' && activeGroup && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {groups.map((g) => (
                      <button key={g.id} onClick={() => setActiveGroupId(g.id)} className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold flex items-center gap-1.5 transition ${g.id === activeGroup.id ? theme.primaryBtn : theme.secondaryBtn}`}>
                        <span>{g.emoji}</span><span>{g.name}</span>
                      </button>
                    ))}
                    <button onClick={() => setShowAddGroupModal(true)} className={`px-3.5 py-2.5 rounded-2xl text-xs font-bold ${theme.accentSoft} flex items-center gap-1`}><FolderPlus className="w-4 h-4" /><span>گروه جدید</span></button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button onClick={openOcrModal} className={`${theme.secondaryBtn} px-3.5 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-1.5`}><Camera className="w-4 h-4 text-orange-500" /><span>اسکن فاکتور (OCR)</span></button>
                    <button onClick={() => setShowReportModal(true)} className={`${theme.secondaryBtn} px-3.5 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-1.5`}><Copy className="w-4 h-4 text-emerald-500" /><span>گزارش تسویه</span></button>
                    <button onClick={() => setShowGuestModal(true)} className={`${theme.secondaryBtn} px-3.5 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-1.5`}><ExternalLink className="w-4 h-4 text-blue-500" /><span>حالت مهمان</span></button>
                  </div>
                </div>

                <div className={`${theme.card} p-5 space-y-4`}>
                  <div className="flex items-center justify-between">
                    <h3 className={`text-sm font-black ${theme.textMain}`}>اعضای «{activeGroup.name}» ({activeGroup.members.length.toLocaleString('fa-IR')} نفر)</h3>
                    <button onClick={() => setShowAddMemberModal(true)} className={`${theme.accentSoft} px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1`}><UserPlus className="w-3.5 h-3.5" /><span>افزودن عضو</span></button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {activeGroup.members.map((m) => {
                      const bal = groupBalances[m.id] || 0;
                      return (
                        <div key={m.id} className={`p-3.5 rounded-2xl ${theme.subCard} flex flex-col justify-between gap-2`}>
                          <div className="flex items-center justify-between">
                            <span className={`font-black text-sm ${theme.textMain}`}>{m.name}</span>
                            <span className={`text-xs font-black px-2 py-0.5 rounded-lg ${bal > 10 ? 'bg-emerald-500/15 text-emerald-500' : bal < -10 ? 'bg-rose-500/15 text-rose-500' : 'bg-slate-500/15 text-slate-400'}`}>
                              {bal > 10 ? 'طلبکار' : bal < -10 ? 'بدهکار' : 'تسویه'}
                            </span>
                          </div>
                          <div className={`text-base font-black ${bal > 10 ? 'text-emerald-500' : bal < -10 ? 'text-rose-500' : theme.textMuted}`}>{privacyMode ? '••••••' : `${bal > 0 ? '+' : ''}${formatToman(bal)} ت`}</div>
                          <div className={`text-[11px] ${theme.textMuted} space-y-0.5`}>
                            {m.bankName && (
                              <div className="flex items-center gap-1 text-[10px] font-bold text-orange-500">
                                <Building2 className="w-3 h-3" />
                                <span>{m.bankName}</span>
                              </div>
                            )}
                            {m.cardNumber && m.cardNumber !== 'ثبت نشده' ? (
                              <span dir="ltr" className="tabular-nums tracking-wide inline-block">{m.cardNumber}</span>
                            ) : (
                              'شماره کارت ثبت نشده'
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className={`${theme.card} p-5 space-y-3`}>
                  <h3 className={`text-sm font-black ${theme.textMain}`}>پیشنهاد هوشمند تسویه حساب (کمترین تعداد کارت‌به‌کارت)</h3>
                  {groupTransfers.length === 0 ? (
                    <div className="p-4 rounded-2xl bg-emerald-500/10 text-emerald-500 text-xs font-bold text-center">🎉 تمام حساب‌های این گروه کاملاً صاف و تسویه شده است!</div>
                  ) : (
                    <div className="space-y-2.5">
                      {groupTransfers.map((tr, idx) => {
                        const fromM = getGroupMember(activeGroup, tr.from);
                        const toM = getGroupMember(activeGroup, tr.to);
                        return (
                          <div key={idx} className={`p-3.5 rounded-2xl ${theme.subCard} flex flex-wrap items-center justify-between gap-3`}>
                            <div className="space-y-0.5">
                              <div className="text-sm font-extrabold">
                                <span className="text-rose-500">{fromM.name}</span>
                                <span className={`mx-2 text-xs ${theme.textMuted}`}>باید بدهد به</span>
                                <span className="text-emerald-500">{toM.name}</span>
                              </div>
                              {toM.cardNumber && toM.cardNumber !== 'ثبت نشده' && (
                                <div className={`text-[11px] ${theme.textMuted} flex items-center gap-1.5 flex-wrap`}>
                                  <span>کارت {toM.name}{toM.bankName ? ` (${toM.bankName})` : ''}:</span>
                                  <span dir="ltr" className="tabular-nums tracking-wide font-semibold">{toM.cardNumber}</span>
                                  <button
                                    type="button"
                                    onClick={() => copyToClipboard(toEnglishDigits(toM.cardNumber).replace(/\D/g, ''), `شماره کارت ${toM.name} کپی شد!`)}
                                    title={`کپی شماره کارت ${toM.name}`}
                                    className="p-0.5 rounded hover:text-orange-500 transition"
                                  >
                                    <Copy className="w-3 h-3" />
                                  </button>
                                </div>
                              )}
                            </div>
                            <div className="flex items-center gap-3">
                              <span className={`font-black text-base ${theme.textMain}`}>{showMoney(tr.amount)} ت</span>
                              <button onClick={() => handleSettleTransfer(tr)} className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3.5 py-2 rounded-xl flex items-center gap-1"><Check className="w-3.5 h-3.5" /><span>تسویه شد</span></button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className={`${theme.card} p-5 space-y-3`}>
                  <div className="flex items-center justify-between">
                    <h3 className={`text-sm font-black ${theme.textMain}`}>لیست هزینه‌های گروه</h3>
                    <div className="flex gap-2">
                      <button onClick={() => setShowSmartModal(true)} className={`${theme.primaryBtn} text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5`}><SmartWaveIcon className="w-3.5 h-3.5" /><span>ثبت صوتی</span></button>
                      <button onClick={() => openManualDraft('group')} className={`${theme.secondaryBtn} text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1`}><Plus className="w-3.5 h-3.5" /><span>دستی</span></button>
                    </div>
                  </div>
                  {Array.isArray(activeGroup.presets) && activeGroup.presets.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <span className={`text-[10px] font-bold ${theme.textMuted}`}>ثبت سریع قالب {activeGroup.emoji}:</span>
                      {activeGroup.presets.map((p, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() =>
                            setDraftEntry({
                              mode: 'group',
                              groupId: activeGroup.id,
                              payerId: 'u-me',
                              totalAmount: p.amount,
                              category: p.category,
                              description: p.label,
                              splits: calculateExactSplits(p.amount, activeGroup.members.map((m) => m.id)),
                            })
                          }
                          className={`text-[11px] font-bold px-2.5 py-1 rounded-xl ${theme.subCard} hover:border-orange-400 transition`}
                        >
                          + {p.label}
                        </button>
                      ))}
                    </div>
                  )}
                  <div className="space-y-2.5">
                    {activeGroup.expenses.map((exp) => {
                      const payer = getGroupMember(activeGroup, exp.payerId);
                      return (
                        <div key={exp.id} className={`p-3.5 rounded-2xl ${theme.subCard} flex items-center justify-between gap-3`}>
                          <div>
                            <div className={`font-extrabold text-sm ${theme.textMain}`}>{exp.description}</div>
                            <div className={`text-[11px] ${theme.textMuted} mt-0.5`}>پرداخت توسط <strong className={theme.textMain}>{payer.name}</strong> • {exp.category} • {exp.date}</div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="font-black text-sm text-orange-500">{showMoney(exp.totalAmount)} ت</span>
                            <button onClick={() => handleDeleteGroupExpense(exp.id)} className={`${theme.textMuted} hover:text-rose-500 p-1`}><Trash2 className="w-4 h-4" /></button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'finance' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {accounts.map((acc) => (
                    <div key={acc.id} className={`p-5 rounded-3xl bg-gradient-to-br ${acc.color} text-white shadow-md flex flex-col justify-between h-36`}>
                      <div className="flex items-center justify-between"><span className="font-black text-sm">{acc.name}</span><CreditCard className="w-5 h-5 opacity-80" /></div>
                      <div className="text-xl font-black">{showMoney(acc.balance)} تومان</div>
                      <div className="text-[11px] opacity-85">
                        {/[0-9۰-۹]/.test(acc.number) ? (
                          <span dir="ltr" className="tabular-nums tracking-wider inline-block">{acc.number}</span>
                        ) : (
                          acc.number
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className={`${theme.card} p-5 space-y-4`}>
                  <h3 className={`text-sm font-black ${theme.textMain}`}>بودجه‌بندی ماهانه (با هشدار رنگی)</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {budgets.map((b) => {
                      const spent = categoryExpenseMap[b.category] || 0;
                      const pct = b.limit > 0 ? Math.round((spent / b.limit) * 100) : 0;
                      const barColor = pct >= 100 ? 'bg-rose-500' : pct >= 80 ? 'bg-amber-500' : 'bg-emerald-500';
                      const isEditing = editingBudgetCat === b.category;
                      return (
                        <div key={b.category} className={`p-4 rounded-2xl ${theme.subCard} space-y-2`}>
                          <div className="flex items-center justify-between text-xs">
                            <span className={`font-black ${theme.textMain}`}>{b.category}</span>
                            <div className="flex items-center gap-2">
                              <span className={`font-black ${pct >= 100 ? 'text-rose-500' : pct >= 80 ? 'text-amber-500' : 'text-emerald-500'}`}>{pct.toLocaleString('fa-IR')}٪</span>
                              <button onClick={() => { setEditingBudgetCat(isEditing ? null : b.category); setEditingBudgetVal(String(b.limit)); }} className={`${theme.textMuted} hover:text-orange-500`}><Pencil className="w-3.5 h-3.5" /></button>
                            </div>
                          </div>
                          <div className={`w-full h-2.5 ${isDark ? 'bg-slate-800' : 'bg-slate-200'} rounded-full overflow-hidden`}>
                            <div className={`h-full rounded-full ${barColor} transition-all`} style={{ width: `${Math.min(100, pct)}%` }} />
                          </div>
                          {isEditing ? (
                            <div className="flex items-center gap-1.5 pt-1">
                              <input type="number" value={editingBudgetVal} onChange={(e) => setEditingBudgetVal(e.target.value)} className={`flex-1 ${theme.input} rounded-lg px-2 py-1 text-xs`} placeholder="سقف جدید" />
                              <button onClick={() => handleSaveBudgetLimit(b.category)} className={`${theme.primaryBtn} text-[11px] font-bold px-2.5 py-1 rounded-lg`}>ذخیره</button>
                            </div>
                          ) : (
                            <div className={`flex items-center justify-between text-[11px] ${theme.textMuted}`}><span>مصرف: {showMoney(spent)} ت</span><span>سقف: {showMoney(b.limit)} ت</span></div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  <div className={`${theme.card} p-5 space-y-3`}>
                    <div className="flex items-center justify-between">
                      <h3 className={`text-sm font-black ${theme.textMain} flex items-center gap-1.5`}><Calendar className="w-4 h-4 text-orange-500" /><span>تقویم اقساط و خرج‌های ثابت</span></h3>
                      <button onClick={() => setShowAddBill((v) => !v)} className={`${theme.accentSoft} text-xs font-bold px-2.5 py-1 rounded-xl`}>+ قسط جدید</button>
                    </div>
                    {showAddBill && (
                      <div className={`p-3 rounded-2xl ${theme.subCard} flex flex-wrap gap-2`}>
                        <input value={newBillTitle} onChange={(e) => setNewBillTitle(e.target.value)} placeholder="عنوان قسط" className={`flex-1 ${theme.input} rounded-xl px-3 py-2 text-xs`} />
                        <input type="number" value={newBillAmount} onChange={(e) => setNewBillAmount(e.target.value)} placeholder="مبلغ (تومان)" className={`w-28 ${theme.input} rounded-xl px-3 py-2 text-xs`} />
                        <input value={newBillDue} onChange={(e) => setNewBillDue(e.target.value)} placeholder="سررسید" className={`w-20 ${theme.input} rounded-xl px-2 py-2 text-xs`} />
                        <button onClick={handleAddBill} className={`${theme.primaryBtn} text-xs font-bold px-3 py-2 rounded-xl`}>ثبت</button>
                      </div>
                    )}
                    <div className="space-y-2.5">
                      {bills.map((bill) => (
                        <div key={bill.id} className={`p-3.5 rounded-2xl ${theme.subCard} flex items-center justify-between gap-2`}>
                          <div><div className={`font-bold text-sm ${theme.textMain}`}>{bill.title}</div><div className={`text-[11px] ${theme.textMuted}`}>سررسید: {bill.dueDay}</div></div>
                          <div className="flex items-center gap-2 sm:gap-3">
                            <span className={`font-black text-sm ${theme.textMain}`}>{showMoney(bill.amount)} ت</span>
                            {bill.paid ? <span className="text-xs font-bold text-emerald-500 bg-emerald-500/15 px-2.5 py-1 rounded-xl">پرداخت شد</span> : <button onClick={() => handlePayBill(bill)} className={`${theme.primaryBtn} text-xs font-bold px-3 py-1.5 rounded-xl`}>پرداخت شد</button>}
                            <button onClick={() => handleDeleteBill(bill.id)} className={`${theme.textMuted} hover:text-rose-500 p-1`}><Trash2 className="w-3.5 h-3.5" /></button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className={`${theme.card} p-5 space-y-3`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className={`text-sm font-black ${theme.textMain} flex items-center gap-1.5`}><PiggyBank className="w-4 h-4 text-orange-500" /><span>قلک‌های پس‌انداز و چالش‌ها</span></h3>
                      <div className="flex items-center gap-1.5">
                        <button onClick={() => setShowChallengeModal(true)} className="bg-amber-500/15 text-amber-600 text-xs font-bold px-2.5 py-1 rounded-xl flex items-center gap-1"><Flame className="w-3.5 h-3.5" /><span>چالش ۲۱ / ۵۲</span></button>
                        <button onClick={() => setShowAddGoal((v) => !v)} className={`${theme.accentSoft} text-xs font-bold px-2.5 py-1 rounded-xl`}>+ قلک جدید</button>
                      </div>
                    </div>
                    {showAddGoal && (
                      <div className={`p-3 rounded-2xl ${theme.subCard} flex flex-wrap gap-2`}>
                        <input value={newGoalTitle} onChange={(e) => setNewGoalTitle(e.target.value)} placeholder="عنوان هدف" className={`flex-1 ${theme.input} rounded-xl px-3 py-2 text-xs`} />
                        <input type="number" value={newGoalTarget} onChange={(e) => setNewGoalTarget(e.target.value)} placeholder="مبلغ هدف (تومان)" className={`w-32 ${theme.input} rounded-xl px-3 py-2 text-xs`} />
                        <button onClick={handleAddGoal} className={`${theme.primaryBtn} text-xs font-bold px-3 py-2 rounded-xl`}>ساخت</button>
                      </div>
                    )}
                    <div className="space-y-3">
                      {savingsGoals.map((goal) => {
                        const pct = Math.min(100, Math.round((goal.saved / goal.target) * 100));
                        const isDone = pct >= 100;
                        const depositAmt = goal.stepAmount || 500000;
                        return (
                          <div key={goal.id} className={`p-3.5 rounded-2xl ${theme.subCard} space-y-2 ${isDone ? 'ring-1 ring-emerald-500/40' : ''}`}>
                            <div className="flex items-center justify-between gap-2">
                              <div className="min-w-0">
                                <span className={`font-bold text-sm ${theme.textMain}`}>{goal.emoji} {goal.title}</span>
                                {goal.totalSteps && (
                                  <span className={`mr-2 text-[10px] font-bold px-2 py-0.5 rounded-full ${isDone ? 'bg-emerald-500/15 text-emerald-600' : 'bg-amber-500/15 text-amber-600'}`}>
                                    {goal.stepLabel} {(goal.completedSteps || 0).toLocaleString('fa-IR')} از {goal.totalSteps.toLocaleString('fa-IR')}
                                  </span>
                                )}
                              </div>
                              <div className="flex items-center gap-2 shrink-0">
                                <span className={`text-xs font-black ${isDone ? 'text-emerald-500' : 'text-orange-500'}`}>{pct.toLocaleString('fa-IR')}٪</span>
                                <button onClick={() => handleDeleteGoal(goal.id)} className={`${theme.textMuted} hover:text-rose-500`}><Trash2 className="w-3.5 h-3.5" /></button>
                              </div>
                            </div>
                            <div className={`w-full h-2.5 ${isDark ? 'bg-slate-800' : 'bg-slate-200'} rounded-full overflow-hidden`}>
                              <div className={`h-full rounded-full transition-all duration-300 ${isDone ? 'bg-emerald-500' : 'bg-orange-500'}`} style={{ width: `${pct}%` }} />
                            </div>
                            <div className="flex items-center justify-between text-[11px]">
                              <span className={theme.textMuted}>{showMoney(goal.saved)} از {showMoney(goal.target)} ت</span>
                              {isDone ? (
                                <span className="text-emerald-500 font-black">🎉 تکمیل شد!</span>
                              ) : (
                                <button onClick={() => handleDepositGoal(goal.id, depositAmt)} className="text-emerald-500 font-extrabold hover:underline">
                                  {goal.isChallenge ? `✓ تیک ${goal.stepLabel} (+${formatToman(depositAmt)} ت)` : '+ واریز ۵۰۰ تومن'}
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className={`${theme.card} p-5 space-y-3`}>
                  <div className="flex items-center justify-between">
                    <h3 className={`text-sm font-black ${theme.textMain}`}>تراکنش‌های شخصی اخیر</h3>
                    <button onClick={() => openManualDraft('personal')} className={`${theme.primaryBtn} text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1`}><Plus className="w-3.5 h-3.5" /><span>تراکنش جدید</span></button>
                  </div>
                  <div className="space-y-2">
                    {personalTx.slice(0, 12).map((tx) => (
                      <div key={tx.id} className={`p-3 rounded-2xl ${theme.subCard} flex items-center justify-between text-xs gap-2`}>
                        <div><div className={`font-bold ${theme.textMain}`}>{tx.description}</div><div className={`text-[10px] ${theme.textMuted} mt-0.5`}>{tx.category} • {tx.date}</div></div>
                        <div className="flex items-center gap-2.5">
                          <span className={`font-black text-sm ${tx.type === 'income' ? 'text-emerald-500' : 'text-rose-500'}`}>{privacyMode ? '••••' : `${tx.type === 'income' ? '+' : '-'}${formatToman(tx.amount)} ت`}</span>
                          <button onClick={() => handleDeletePersonalTx(tx)} className={`${theme.textMuted} hover:text-rose-500 p-1`}><Trash2 className="w-3.5 h-3.5" /></button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'contacts' && (
              <div className="space-y-5">
                <div className={`${theme.card} p-5 flex flex-wrap items-center justify-between gap-3`}>
                  <div>
                    <h3 className={`text-base font-black ${theme.textMain} flex items-center gap-2`}>
                      <BookUser className="w-5 h-5 text-orange-500" />
                      <span>دفترچه مخاطبین و شماره کارت‌ها</span>
                    </h3>
                    <p className={`text-xs ${theme.textMuted} mt-0.5`}>
                      شماره کارت و نام بانک دوستانتان را یک‌بار ذخیره کنید تا در تسویه حساب و ساخت گروه‌ها همیشه در دسترس باشد.
                    </p>
                  </div>
                  <button onClick={openNewContactModal} className={`${theme.primaryBtn} text-xs font-black px-4 py-2.5 rounded-2xl flex items-center gap-1.5`}>
                    <UserPlus className="w-4 h-4" />
                    <span>مخاطب جدید</span>
                  </button>
                </div>

                <div className={`${theme.card} p-4 flex flex-wrap items-center gap-3`}>
                  <div className="relative flex-1 min-w-[200px]">
                    <Search className={`w-4 h-4 ${theme.textMuted} absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none`} />
                    <input
                      value={contactSearch}
                      onChange={(e) => setContactSearch(e.target.value)}
                      placeholder="جستجو با نام، بانک، شماره کارت یا یادداشت..."
                      className={`w-full ${theme.input} rounded-xl pr-10 pl-3 py-2.5 text-xs`}
                    />
                  </div>
                  <span className={`text-xs font-bold px-3 py-2 rounded-xl ${theme.accentSoft}`}>
                    {contacts.length.toLocaleString('fa-IR')} مخاطب ذخیره‌شده
                  </span>
                </div>

                {filteredContacts.length === 0 ? (
                  <div className={`${theme.card} p-10 text-center space-y-3`}>
                    <div className="text-3xl">📇</div>
                    <div className={`text-sm font-black ${theme.textMain}`}>مخاطبی پیدا نشد</div>
                    <p className={`text-xs ${theme.textMuted}`}>می‌توانید همین حالا مخاطب جدید همراه با شماره کارت و بانک ثبت کنید.</p>
                    <button onClick={openNewContactModal} className={`${theme.primaryBtn} text-xs font-bold px-4 py-2.5 rounded-xl`}>
                      + افزودن اولین مخاطب
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredContacts.map((c) => {
                      const inActiveGroup = activeGroup?.members.some((m) => m.name === c.name);
                      return (
                        <div key={c.id} className={`${theme.card} p-4 flex flex-col justify-between gap-3`}>
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-3 min-w-0">
                              <div className={`w-10 h-10 rounded-2xl ${theme.accentSoft} font-black text-sm flex items-center justify-center shrink-0`}>
                                {c.name.slice(0, 1)}
                              </div>
                              <div className="min-w-0">
                                <div className={`font-black text-sm ${theme.textMain} truncate`}>{c.name}</div>
                                {c.bankName ? (
                                  <div className="text-[11px] font-bold text-orange-500 flex items-center gap-1 mt-0.5">
                                    <Building2 className="w-3 h-3 shrink-0" />
                                    <span className="truncate">{c.bankName}</span>
                                  </div>
                                ) : (
                                  <div className={`text-[10px] ${theme.textMuted} mt-0.5`}>بانک ثبت نشده</div>
                                )}
                              </div>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              <button onClick={() => openEditContactModal(c)} title="ویرایش" className={`p-1.5 rounded-lg ${theme.textMuted} hover:text-orange-500 transition`}>
                                <Pencil className="w-3.5 h-3.5" />
                              </button>
                              <button onClick={() => handleDeleteContact(c)} title="حذف" className={`p-1.5 rounded-lg ${theme.textMuted} hover:text-rose-500 transition`}>
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          <div className={`p-3 rounded-2xl ${theme.subCard} flex items-center justify-between gap-2`}>
                            {c.cardNumber ? (
                              <>
                                <span dir="ltr" className={`text-xs font-extrabold tabular-nums tracking-wide ${theme.textMain}`}>
                                  {c.cardNumber}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => copyToClipboard(toEnglishDigits(c.cardNumber).replace(/\D/g, ''), `شماره کارت ${c.name} کپی شد!`)}
                                  className={`p-1.5 rounded-lg ${theme.secondaryBtn} transition shrink-0`}
                                  title="کپی شماره کارت"
                                >
                                  <Copy className="w-3.5 h-3.5" />
                                </button>
                              </>
                            ) : (
                              <span className={`text-[11px] ${theme.textMuted}`}>شماره کارت ثبت نشده</span>
                            )}
                          </div>

                          {(c.phone || c.note) && (
                            <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] ${theme.textMuted}`}>
                              {c.phone && (
                                <span className="flex items-center gap-1">
                                  <Phone className="w-3 h-3" />
                                  <span dir="ltr" className="tabular-nums">{c.phone}</span>
                                </span>
                              )}
                              {c.note && <span className="truncate">• {c.note}</span>}
                            </div>
                          )}

                          {activeGroup && (
                            <button
                              type="button"
                              disabled={inActiveGroup}
                              onClick={() => handleAddContactToActiveGroup(c)}
                              className={`w-full py-2 rounded-xl text-[11px] font-bold transition flex items-center justify-center gap-1.5 ${
                                inActiveGroup
                                  ? 'bg-emerald-500/10 text-emerald-600 cursor-default'
                                  : theme.secondaryBtn
                              }`}
                            >
                              {inActiveGroup ? (
                                <>
                                  <Check className="w-3.5 h-3.5" />
                                  <span>عضو گروه «{activeGroup.name}»</span>
                                </>
                              ) : (
                                <>
                                  <Plus className="w-3.5 h-3.5" />
                                  <span>افزودن به گروه «{activeGroup.name}»</span>
                                </>
                              )}
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'autobanks' && (
              <div className="space-y-5">
                <div className={`${theme.heroCard} p-6 flex flex-wrap items-center justify-between gap-4`}>
                  <div className="space-y-1.5 max-w-xl">
                    <h3 className="text-lg font-black flex items-center gap-2"><ScanLine className="w-5 h-5 text-orange-400" /><span>ثبت خودکار از نوتیفیکیشن و پیامک بانکی اندروید</span></h3>
                    <p className="text-xs opacity-80 leading-relaxed">در نسخه اندروید دونگ‌گو، پیامک‌های واریز و برداشت بانکی خودکار خوانده و به فاکتور آماده تبدیل می‌شوند. همین حالا می‌توانید شبیه‌ساز نوتیفیکیشن را تست کنید یا متن پیامک بانکی خود را پیست کنید.</p>
                  </div>
                  <button onClick={triggerBankNotifSim} className="bg-orange-500 hover:bg-orange-600 text-white font-black text-xs px-5 py-3 rounded-2xl shadow-lg flex items-center gap-2"><Bell className="w-4 h-4" /><span>شبیه‌ساز نوتیف بانکی</span></button>
                </div>

                <div className={`${theme.card} p-5 space-y-3`}>
                  <h4 className={`text-sm font-black ${theme.textMain}`}>تحلیل فوری پیامک بانکی (کپی و پیست)</h4>
                  <textarea rows={3} value={smsText} onChange={(e) => setSmsText(e.target.value)} placeholder="مثلاً: بلوبانک: برداشت مبلغ 385,000 تومان از حساب شما..." className={`w-full ${theme.input} rounded-2xl p-3.5 text-xs leading-relaxed`} />
                  <div className="flex flex-wrap gap-2">
                    <button onClick={() => smsText.trim() && setParsedSms(parseBankSms(smsText))} className={`${theme.primaryBtn} text-xs font-bold px-5 py-2.5 rounded-xl`}>استخراج خودکار اطلاعات</button>
                    <button onClick={() => { const sample = 'بانک ملت: برداشت مبلغ 5,400,000 ریال بابت خرید فروشگاهی'; setSmsText(sample); setParsedSms(parseBankSms(sample)); }} className={`${theme.secondaryBtn} text-xs font-bold px-4 py-2.5 rounded-xl`}>تست با پیامک نمونه</button>
                  </div>
                  {parsedSms && (
                    <div className={`p-4 rounded-2xl ${theme.subCard} mt-3 space-y-3`}>
                      <div className="flex items-center justify-between"><span className="text-xs font-black text-emerald-500">✅ پیامک با موفقیت تحلیل شد:</span><span className={`text-xs font-bold ${theme.textMuted}`}>{parsedSms.bank}</span></div>
                      <div className="flex flex-wrap items-center justify-between gap-2"><div className="text-sm font-extrabold">{parsedSms.description}</div><div className="text-lg font-black text-orange-500">{formatToman(parsedSms.amount)} تومان</div></div>
                      <div className="flex gap-2">
                        <button onClick={() => saveBankEvent(parsedSms, 'personal')} className={`flex-1 ${theme.primaryBtn} text-xs font-bold py-2.5 rounded-xl`}>ثبت در مالی شخصی</button>
                        <button onClick={() => saveBankEvent(parsedSms, 'group')} className={`flex-1 ${theme.secondaryBtn} text-xs font-bold py-2.5 rounded-xl`}>تقسیم در گروه «{activeGroup?.name}»</button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="space-y-5">
                <div className={`${theme.card} p-5 space-y-3`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className={`font-extrabold text-sm ${theme.textMain} flex items-center gap-2`}>
                      <UserCircle2 className="w-4 h-4 text-orange-500" />
                      <span>پروفایل و همگام‌سازی ابری (نام کاربری و رمز)</span>
                    </h3>
                    <span className={`text-[10px] font-black px-2.5 py-0.5 rounded-full ${authUser ? 'bg-emerald-500/15 text-emerald-500' : theme.accentSoft}`}>
                      {authUser ? `واردشده: ${authUser.username}` : 'حالت محلی'}
                    </span>
                  </div>
                  {authUser ? (
                    <div className="space-y-3">
                      <p className={`text-xs ${theme.textMuted}`}>
                        اطلاعات شما به‌صورت خودکار روی حساب <strong className={theme.textMain}>{authUser.username}</strong> ذخیره می‌شود؛ اگر دستگاه را عوض کنید یا مرورگر را پاک کنید، با همان نام کاربری و رمز عبور همه چیز برمی‌گردد.
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => syncToCloud(authUser.token, false)}
                          disabled={syncStatus === 'syncing'}
                          className={`${theme.primaryBtn} text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5 disabled:opacity-50`}
                        >
                          <RefreshCw className={`w-3.5 h-3.5 ${syncStatus === 'syncing' ? 'animate-spin' : ''}`} />
                          <span>ذخیره ابری الان</span>
                        </button>
                        <button
                          type="button"
                          onClick={restoreFromCloud}
                          className={`${theme.secondaryBtn} text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5`}
                        >
                          <Cloud className="w-3.5 h-3.5 text-blue-500" />
                          <span>بازیابی از سرور</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleLogout}
                          className="bg-rose-500/15 text-rose-500 text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5"
                        >
                          <LogOut className="w-3.5 h-3.5" />
                          <span>خروج</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className={`text-xs ${theme.textMuted} flex-1 min-w-[200px]`}>
                        با ساخت حساب رایگان (فقط نام کاربری و رمز عبور)، تمام گروه‌ها، مخاطبین و تراکنش‌هایتان برای همیشه ذخیره می‌شود و روی هر گوشی یا کامپیوتری قابل بازیابی است.
                      </p>
                      <button
                        type="button"
                        onClick={() => { setAuthMode('register'); setAuthError(''); setShowAuthModal(true); }}
                        className={`${theme.primaryBtn} text-xs font-black px-5 py-2.5 rounded-xl`}
                      >
                        ورود / ساخت حساب کاربری
                      </button>
                    </div>
                  )}
                </div>

                <div className={`${theme.card} p-5 space-y-3`}>
                  <h3 className={`font-extrabold text-sm ${theme.textMain} flex items-center gap-2`}><Palette className="w-4 h-4 text-orange-500" /><span>استودیوی تم و ظاهر</span></h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {Object.values(THEMES).map((t) => (
                      <button key={t.id} onClick={() => { setThemeId(t.id); showToast(`تم «${t.name}» فعال شد!`); }} className={`p-3.5 rounded-2xl text-right border transition flex items-center justify-between ${themeId === t.id ? 'border-orange-500 ring-2 ring-orange-500/20' : theme.border} ${theme.subCard}`}>
                        <div><div className={`text-xs font-black ${theme.textMain}`}>{t.name}</div><div className={`text-[10px] ${theme.textMuted} mt-0.5`}>{t.desc}</div></div>
                        <div className="flex -space-x-1 space-x-reverse">{t.previewColors.map((c, idx) => <span key={idx} className="w-4 h-4 rounded-full border border-white shadow-sm" style={{ backgroundColor: c }} />)}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className={`${theme.card} p-5 space-y-4`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className={`font-extrabold text-sm ${theme.textMain} flex items-center gap-2`}>
                      <KeyRound className="w-4 h-4 text-orange-500" />
                      <span>قفل امنیتی برنامه (رمز عددی یا الگو)</span>
                    </h3>
                    <span className={`text-[10px] font-black px-2.5 py-0.5 rounded-full ${hasActiveLock ? 'bg-emerald-500/15 text-emerald-500' : theme.accentSoft}`}>
                      {lockType === 'pattern' && appPattern ? 'فعال: الگو (پترن)' : lockType === 'pin' && appPin ? 'فعال: رمز ۴ رقمی' : 'غیرفعال'}
                    </span>
                  </div>

                  <div className={`inline-flex p-1 rounded-xl ${theme.subCard} gap-1`}>
                    <button
                      type="button"
                      onClick={() => setLockModeDraft('pin')}
                      className={`px-4 py-2 rounded-lg text-xs font-bold transition ${
                        lockModeDraft === 'pin' ? theme.primaryBtn : theme.textMuted
                      }`}
                    >
                      رمز عددی (۴ رقم)
                    </button>
                    <button
                      type="button"
                      onClick={() => setLockModeDraft('pattern')}
                      className={`px-4 py-2 rounded-lg text-xs font-bold transition ${
                        lockModeDraft === 'pattern' ? theme.primaryBtn : theme.textMuted
                      }`}
                    >
                      الگو (پترن)
                    </button>
                  </div>

                  {lockModeDraft === 'pin' ? (
                    <div className="flex flex-wrap gap-2">
                      <input
                        type="password"
                        maxLength={4}
                        value={newPinDraft}
                        onChange={(e) => setNewPinDraft(toEnglishDigits(e.target.value).replace(/\D/g, ''))}
                        placeholder="رمز ۴ رقمی جدید"
                        className={`w-44 ${theme.input} rounded-xl px-3.5 py-2.5 text-xs tracking-widest`}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (newPinDraft.length !== 4) {
                            showToast('رمز باید دقیقاً ۴ رقم باشد.', 'error');
                            return;
                          }
                          setAppPin(newPinDraft);
                          setLockType('pin');
                          setNewPinDraft('');
                          showToast('قفل عددی ۴ رقمی فعال شد!');
                        }}
                        className={`${theme.primaryBtn} text-xs font-bold px-4 py-2.5 rounded-xl`}
                      >
                        تنظیم رمز عددی
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <p className={`text-xs ${theme.textMuted}`}>انگشت یا موس را روی حداقل ۴ نقطه بکشید تا الگوی قفل ذخیره شود:</p>
                      <div className="flex justify-start">
                        <PatternLock
                          dark={isDark}
                          size={220}
                          onComplete={(pat, count) => {
                            if (count < 4) {
                              showToast('الگو باید حداقل از ۴ نقطه عبور کند.', 'error');
                              return;
                            }
                            setAppPattern(pat);
                            setLockType('pattern');
                            showToast('قفل الگویی (پترن) با موفقیت فعال شد!');
                          }}
                        />
                      </div>
                    </div>
                  )}

                  {hasActiveLock && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setIsLocked(true)}
                        className={`${theme.secondaryBtn} text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5`}
                      >
                        <Lock className="w-3.5 h-3.5" />
                        <span>قفل فوری</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setAppPin('');
                          setAppPattern('');
                          setLockType('none');
                          showToast('قفل امنیتی غیرفعال شد.', 'info');
                        }}
                        className="bg-rose-500/15 text-rose-500 text-xs font-bold px-4 py-2.5 rounded-xl"
                      >
                        حذف قفل
                      </button>
                    </div>
                  )}
                </div>

                <div className={`${theme.card} p-5 space-y-3`}>
                  <h3 className={`font-extrabold text-sm ${theme.textMain} flex items-center gap-2`}><FileSpreadsheet className="w-4 h-4 text-emerald-500" /><span>خروجی اکسل (CSV) و بکاپ کامل (JSON)</span></h3>
                  <div className="flex flex-wrap gap-2.5">
                    <button onClick={handleExportPersonalCsv} className={`${theme.secondaryBtn} text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5`}><Download className="w-4 h-4 text-emerald-500" /><span>اکسل مالی شخصی</span></button>
                    <button onClick={handleExportGroupsCsv} className={`${theme.secondaryBtn} text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5`}><Download className="w-4 h-4 text-emerald-500" /><span>اکسل دونگ گروه‌ها</span></button>
                    <button onClick={handleDownloadJsonBackup} className={`${theme.secondaryBtn} text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5`}><Download className="w-4 h-4 text-orange-500" /><span>دانلود بکاپ JSON</span></button>
                    <label className={`${theme.secondaryBtn} text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5 cursor-pointer`}><Upload className="w-4 h-4 text-blue-500" /><span>بازیابی بکاپ</span><input type="file" accept=".json" onChange={handleRestoreJsonBackup} className="hidden" /></label>
                    <button onClick={handleResetDemo} className="bg-rose-500/15 text-rose-500 text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5"><RotateCcw className="w-4 h-4" /><span>پاک کردن همه داده‌ها</span></button>
                  </div>
                </div>

                <div className={`${theme.card} p-5`}>
                  <div className="flex items-center gap-4">
                    <TangieBrandIcon variant="orange" className="w-12 h-12 shrink-0" />
                    <div>
                      <div className={`text-sm font-black ${theme.textMain}`}>گروه فناوری تانجی | TANGIE</div>
                      <div className="text-[11px] font-bold text-orange-500" dir="ltr">CREATE INTELLIGENCE THAT CARES</div>
                      <div className={`text-[11px] ${theme.textMuted} mt-0.5`}>اپلیکیشن «دونگ‌گو | DONG-GO» یکی از محصولات هوشمند مجموعه تانجی است.</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      <nav
        className={`lg:hidden fixed bottom-3 left-3 right-3 z-30 rounded-2xl border shadow-xl backdrop-blur-xl px-1.5 py-1.5 grid grid-cols-5 items-center ${
          isDark ? 'bg-[#0F172A]/92 border-slate-700/80' : 'bg-white/92 border-slate-200/80'
        }`}
      >
        {[navItems[0], navItems[1]].map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => { setActiveTab(item.id); setShowMobileMenu(false); }}
              className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl text-[10px] font-bold transition ${
                active ? 'text-orange-500 bg-orange-500/10' : theme.textMuted
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}

        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setShowSmartModal(true)}
            aria-label="ثبت هوشمند"
            className={`-mt-6 w-13 h-13 w-[52px] h-[52px] rounded-2xl ${theme.primaryBtn} flex items-center justify-center shadow-lg shadow-orange-500/30 active:scale-95 transition`}
          >
            <SmartWaveIcon className="w-6 h-6" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => { setActiveTab('finance'); setShowMobileMenu(false); }}
          className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl text-[10px] font-bold transition ${
            activeTab === 'finance' ? 'text-orange-500 bg-orange-500/10' : theme.textMuted
          }`}
        >
          <CreditCard className="w-5 h-5" />
          <span>مالی</span>
        </button>

        <button
          type="button"
          onClick={() => setShowMobileMenu(true)}
          className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl text-[10px] font-bold transition ${
            ['contacts', 'autobanks', 'settings'].includes(activeTab) || showMobileMenu
              ? 'text-orange-500 bg-orange-500/10'
              : theme.textMuted
          }`}
        >
          <Menu className="w-5 h-5" />
          <span>بیشتر</span>
        </button>
      </nav>

      {showMobileMenu && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end"
          onClick={() => setShowMobileMenu(false)}
        >
          <div
            className={`w-full rounded-t-[28px] p-5 space-y-4 shadow-2xl ${isDark ? 'bg-[#0F172A] text-slate-100' : 'bg-white text-slate-900'}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 rounded-full bg-slate-300/60 mx-auto" />
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <AppProductLogo variant={isDark ? 'dark' : 'light'} className="w-9 h-9" />
                <div>
                  <div className="text-sm font-black">منوی کامل دونگ‌گو</div>
                  <div className={`text-[11px] ${theme.textMuted}`}>دسترسی سریع به همه بخش‌ها</div>
                </div>
              </div>
              <button onClick={() => setShowMobileMenu(false)} className={`p-2 rounded-xl ${theme.secondaryBtn}`}>
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={() => { setActiveTab('contacts'); setShowMobileMenu(false); }}
                className={`p-3.5 rounded-2xl ${theme.subCard} flex items-center gap-2.5 text-right transition ${activeTab === 'contacts' ? 'ring-2 ring-orange-500/40' : ''}`}
              >
                <BookUser className="w-5 h-5 text-orange-500 shrink-0" />
                <span className="text-xs font-extrabold">مخاطبین و کارت‌ها</span>
              </button>
              <button
                onClick={() => { setActiveTab('autobanks'); setShowMobileMenu(false); }}
                className={`p-3.5 rounded-2xl ${theme.subCard} flex items-center gap-2.5 text-right transition ${activeTab === 'autobanks' ? 'ring-2 ring-orange-500/40' : ''}`}
              >
                <ScanLine className="w-5 h-5 text-emerald-500 shrink-0" />
                <span className="text-xs font-extrabold">نوتیف بانکی</span>
              </button>
              <button
                onClick={() => { setActiveTab('settings'); setShowMobileMenu(false); }}
                className={`p-3.5 rounded-2xl ${theme.subCard} flex items-center gap-2.5 text-right transition ${activeTab === 'settings' ? 'ring-2 ring-orange-500/40' : ''}`}
              >
                <SlidersHorizontal className="w-5 h-5 text-blue-500 shrink-0" />
                <span className="text-xs font-extrabold">تنظیمات و امنیت</span>
              </button>
              <button
                onClick={() => { setShowMobileMenu(false); setWrappedSlide(0); setShowWrappedModal(true); }}
                className={`p-3.5 rounded-2xl ${theme.subCard} flex items-center gap-2.5 text-right transition`}
              >
                <Sparkles className="w-5 h-5 text-amber-500 shrink-0" />
                <span className="text-xs font-extrabold">گزارش ماهانه من</span>
              </button>
              <button
                onClick={() => { setShowMobileMenu(false); setShowThemeModal(true); }}
                className={`p-3.5 rounded-2xl ${theme.subCard} flex items-center gap-2.5 text-right transition`}
              >
                <Palette className="w-5 h-5 text-purple-500 shrink-0" />
                <span className="text-xs font-extrabold">تغییر تم ظاهری</span>
              </button>
              <button
                onClick={() => { setShowMobileMenu(false); setShowChatDrawer(true); }}
                className={`p-3.5 rounded-2xl ${theme.subCard} flex items-center gap-2.5 text-right transition`}
              >
                <MessagesSquare className="w-5 h-5 text-orange-500 shrink-0" />
                <span className="text-xs font-extrabold">دستیار هوشمند</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {showSmartModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-lg ${theme.card} overflow-hidden`}>
            <div className={`p-4 border-b ${theme.border} flex items-center justify-between`}>
              <div className="flex items-center gap-2 font-black text-sm"><SmartWaveIcon className="w-5 h-5 text-orange-500" /><span>ثبت هوشمند با صدا یا متن فارسی</span></div>
              <button onClick={() => setShowSmartModal(false)} className={theme.textMuted}><X className="w-5 h-5" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="relative">
                <textarea rows={3} value={aiInput} onChange={(e) => setAiInput(e.target.value)} placeholder="مثلاً: دیشب ۴۵۰ تومن پول شام دادم، من و علی و رضا بودیم ولی رضا ۵۰ تومن کمتر خورد..." className={`w-full ${theme.input} rounded-2xl p-3.5 text-xs leading-relaxed`} />
                <button onClick={toggleVoiceInput} className={`absolute bottom-3 left-3 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 ${isListening ? 'bg-rose-500 text-white animate-pulse' : theme.accentSoft}`}>
                  {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  <span>{isListening ? 'در حال شنیدن...' : 'بگو (فارسی)'}</span>
                </button>
              </div>
              <div className="space-y-2">
                <div className={`text-[11px] font-bold ${theme.textMuted}`}>مثال‌های آماده برای تست سریع:</div>
                <div className="flex flex-wrap gap-1.5">
                  {VOICE_EXAMPLES.map((ex, idx) => (
                    <button key={idx} onClick={() => handleSmartParse(ex)} className={`text-[11px] px-3 py-1.5 rounded-xl ${theme.subCard} hover:border-orange-400 text-right transition`}>{ex}</button>
                  ))}
                </div>
              </div>
              <button onClick={() => handleSmartParse()} disabled={isParsing || !aiInput.trim()} className={`w-full ${theme.primaryBtn} py-3 rounded-2xl font-black text-xs flex items-center justify-center gap-2 disabled:opacity-50`}>
                {isParsing ? <Loader2 className="w-4 h-4 animate-spin" /> : <SmartWaveIcon className="w-4 h-4" />}
                <span>{isParsing ? 'در حال تحلیل هوشمند...' : 'تحلیل و ساخت فاکتور'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {draftEntry && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-lg ${theme.card} overflow-hidden max-h-[90vh] flex flex-col`}>
            <div className={`p-4 border-b ${theme.border} flex items-center justify-between`}>
              <div className="font-black text-sm flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-emerald-500" /><span>تایید و ویرایش قبل از ثبت نهایی</span></div>
              <button onClick={() => setDraftEntry(null)} className={theme.textMuted}><X className="w-5 h-5" /></button>
            </div>
            <div className="p-5 space-y-4 overflow-y-auto">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={`text-[11px] font-bold ${theme.textMuted} block mb-1`}>مبلغ کل (تومان)</label>
                  <input type="number" value={draftEntry.totalAmount} onChange={(e) => { const val = Math.max(0, parseInt(e.target.value, 10) || 0); if (draftEntry.mode === 'group') setDraftEntry({ ...draftEntry, totalAmount: val, splits: calculateExactSplits(val, draftEntry.splits.map((s) => s.userId)) }); else setDraftEntry({ ...draftEntry, totalAmount: val }); }} className={`w-full ${theme.input} rounded-xl px-3 py-2 text-xs font-black`} />
                </div>
                <div>
                  <label className={`text-[11px] font-bold ${theme.textMuted} block mb-1`}>دسته‌بندی</label>
                  <select value={draftEntry.category} onChange={(e) => setDraftEntry({ ...draftEntry, category: e.target.value })} className={`w-full ${theme.input} rounded-xl px-3 py-2 text-xs font-bold`}>{CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}</select>
                </div>
              </div>
              <div>
                <label className={`text-[11px] font-bold ${theme.textMuted} block mb-1`}>شرح تراکنش</label>
                <input value={draftEntry.description} onChange={(e) => setDraftEntry({ ...draftEntry, description: e.target.value })} className={`w-full ${theme.input} rounded-xl px-3 py-2 text-xs`} />
              </div>
              {draftEntry.mode === 'personal' && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={`text-[11px] font-bold ${theme.textMuted} block mb-1`}>نوع تراکنش</label>
                    <select value={draftEntry.type} onChange={(e) => setDraftEntry({ ...draftEntry, type: e.target.value })} className={`w-full ${theme.input} rounded-xl px-3 py-2 text-xs font-bold`}><option value="expense">هزینه (-)</option><option value="income">درآمد (+)</option></select>
                  </div>
                  <div>
                    <label className={`text-[11px] font-bold ${theme.textMuted} block mb-1`}>کارت بانکی</label>
                    <select value={draftEntry.accountId} onChange={(e) => setDraftEntry({ ...draftEntry, accountId: e.target.value })} className={`w-full ${theme.input} rounded-xl px-3 py-2 text-xs font-bold`}>{accounts.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}</select>
                  </div>
                </div>
              )}
              {draftEntry.mode === 'group' && (() => {
                const grp = groups.find((g) => g.id === draftEntry.groupId) || activeGroup;
                const splitsSum = (draftEntry.splits || []).reduce((s, item) => s + (Number(item.shareAmount) || 0), 0);
                const diff = (draftEntry.totalAmount || 0) - splitsSum;
                const isBalanced = Math.abs(diff) <= 1;
                return (
                  <div className="space-y-3">
                    <div>
                      <label className={`text-[11px] font-bold ${theme.textMuted} block mb-1`}>پرداخت‌کننده</label>
                      <select value={draftEntry.payerId} onChange={(e) => setDraftEntry({ ...draftEntry, payerId: e.target.value })} className={`w-full ${theme.input} rounded-xl px-3 py-2 text-xs font-bold`}>{grp.members.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}</select>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className={`text-xs font-bold ${theme.textMuted}`}>سهم هر عضو:</label>
                        <button type="button" onClick={() => setDraftEntry({ ...draftEntry, splits: calculateExactSplits(draftEntry.totalAmount, draftEntry.splits.map((s) => s.userId)) })} className={`text-[11px] font-bold px-2.5 py-1 rounded-lg ${theme.accentSoft}`}>تقسیم مساوی مجدد</button>
                      </div>
                      {grp.members.map((m) => {
                        const splitObj = draftEntry.splits.find((s) => s.userId === m.id);
                        const included = Boolean(splitObj);
                        return (
                          <div key={m.id} className={`flex items-center justify-between p-2 rounded-xl ${theme.subCard}`}>
                            <label className="flex items-center gap-2 text-xs font-bold">
                              <input type="checkbox" checked={included} onChange={() => { const ids = draftEntry.splits.map((s) => s.userId); const nextIds = included ? ids.filter((id) => id !== m.id) : [...ids, m.id]; if (nextIds.length === 0) return; setDraftEntry({ ...draftEntry, splits: calculateExactSplits(draftEntry.totalAmount, nextIds) }); }} />
                              <span>{m.name}</span>
                            </label>
                            {included && (
                              <input type="number" value={splitObj.shareAmount} onChange={(e) => { const v = Math.max(0, parseInt(e.target.value, 10) || 0); setDraftEntry({ ...draftEntry, splits: draftEntry.splits.map((s) => (s.userId === m.id ? { ...s, shareAmount: v } : s)) }); }} className={`w-28 ${theme.input} rounded-lg px-2 py-1 text-xs font-bold text-left`} />
                            )}
                          </div>
                        );
                      })}
                      {!isBalanced && (
                        <div className="p-2.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-500 text-xs font-bold flex items-center gap-2"><AlertTriangle className="w-4 h-4 shrink-0" /><span>اختلاف جمع سهم‌ها با مبلغ کل: {formatToman(Math.abs(diff))} تومان</span></div>
                      )}
                    </div>
                  </div>
                );
              })()}
            </div>
            <div className={`p-4 border-t ${theme.border} flex gap-2`}>
              <button onClick={() => setDraftEntry(null)} className={`px-4 py-3 rounded-2xl font-bold text-xs ${theme.secondaryBtn}`}>انصراف</button>
              <button onClick={handleConfirmDraft} disabled={draftEntry.mode === 'group' && Math.abs((draftEntry.splits || []).reduce((s, item) => s + (Number(item.shareAmount) || 0), 0) - (draftEntry.totalAmount || 0)) > 1} className={`flex-1 ${theme.primaryBtn} font-bold text-xs py-3 rounded-2xl disabled:opacity-40`}>تایید و ثبت نهایی</button>
            </div>
          </div>
        </div>
      )}

      {showAuthModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleAuthSubmit} className={`w-full max-w-sm ${theme.card} p-5 space-y-4`}>
            <div className="flex items-center justify-between">
              <h3 className="font-black text-sm flex items-center gap-2">
                <UserCircle2 className="w-5 h-5 text-orange-500" />
                <span>{authMode === 'register' ? 'ساخت حساب کاربری جدید' : 'ورود به حساب کاربری'}</span>
              </h3>
              <button type="button" onClick={() => setShowAuthModal(false)} className={theme.textMuted}><X className="w-5 h-5" /></button>
            </div>

            <div className={`grid grid-cols-2 p-1 rounded-xl ${theme.subCard} gap-1`}>
              <button
                type="button"
                onClick={() => { setAuthMode('login'); setAuthError(''); }}
                className={`py-2 rounded-lg text-xs font-bold transition ${authMode === 'login' ? theme.primaryBtn : theme.textMuted}`}
              >
                ورود
              </button>
              <button
                type="button"
                onClick={() => { setAuthMode('register'); setAuthError(''); }}
                className={`py-2 rounded-lg text-xs font-bold transition ${authMode === 'register' ? theme.primaryBtn : theme.textMuted}`}
              >
                ثبت‌نام
              </button>
            </div>

            <div className="space-y-2.5">
              <div>
                <label className={`text-[11px] font-bold ${theme.textMuted} block mb-1`}>نام کاربری (انگلیسی / عدد)</label>
                <input
                  value={authUsername}
                  onChange={(e) => setAuthUsername(e.target.value.replace(/[^a-zA-Z0-9._-]/g, ''))}
                  placeholder="مثلاً sajjad"
                  dir="ltr"
                  className={`w-full ${theme.input} rounded-xl px-3 py-2.5 text-xs text-left`}
                />
              </div>
              <div>
                <label className={`text-[11px] font-bold ${theme.textMuted} block mb-1`}>رمز عبور</label>
                <input
                  type="password"
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  placeholder="حداقل ۴ کاراکتر"
                  dir="ltr"
                  className={`w-full ${theme.input} rounded-xl px-3 py-2.5 text-xs text-left`}
                />
              </div>
            </div>

            {authError && (
              <div className="p-2.5 rounded-xl bg-rose-500/15 text-rose-500 text-xs font-bold">{authError}</div>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className={`w-full ${theme.primaryBtn} py-3 rounded-2xl text-xs font-black flex items-center justify-center gap-2 disabled:opacity-50`}
            >
              {authLoading && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{authMode === 'register' ? 'ساخت حساب و ذخیره ابری' : 'ورود و بازیابی اطلاعات'}</span>
            </button>
          </form>
        </div>
      )}

      {showThemeModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-md ${theme.card} overflow-hidden`}>
            <div className={`p-4 border-b ${theme.border} flex items-center justify-between`}><div className="flex items-center gap-2 font-black text-sm"><Palette className="w-5 h-5 text-orange-500" /><span>انتخاب تم و ظاهر دونگ‌گو</span></div><button onClick={() => setShowThemeModal(false)} className={theme.textMuted}><X className="w-5 h-5" /></button></div>
            <div className="p-4 space-y-2.5">
              {Object.values(THEMES).map((t) => (
                <button key={t.id} onClick={() => { setThemeId(t.id); setShowThemeModal(false); showToast(`تم «${t.name}» فعال شد!`); }} className={`w-full p-3.5 rounded-2xl text-right border transition flex items-center justify-between ${themeId === t.id ? 'border-orange-500 ring-2 ring-orange-500/20' : theme.border} ${theme.subCard}`}>
                  <div><div className={`text-xs font-black ${theme.textMain}`}>{t.name}</div><div className={`text-[10px] ${theme.textMuted}`}>{t.desc}</div></div>
                  <div className="flex -space-x-1 space-x-reverse">{t.previewColors.map((c, idx) => <span key={idx} className="w-4 h-4 rounded-full border border-white" style={{ backgroundColor: c }} />)}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {showReportModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-md ${theme.card} p-5 space-y-4`}>
            <div className="flex items-center justify-between"><h3 className="font-black text-sm">گزارش آماده برای تلگرام و واتساپ</h3><button onClick={() => setShowReportModal(false)} className={theme.textMuted}><X className="w-5 h-5" /></button></div>
            <pre className={`p-4 rounded-2xl ${theme.subCard} text-xs leading-6 whitespace-pre-wrap font-sans`}>{generateSettlementReportText()}</pre>
            <button onClick={() => { copyToClipboard(generateSettlementReportText(), 'گزارش تسویه همراه شماره کارت‌ها کپی شد!'); setShowReportModal(false); }} className={`w-full ${theme.primaryBtn} py-3 rounded-2xl text-xs font-black flex items-center justify-center gap-2`}><Copy className="w-4 h-4" /><span>کپی متن گزارش</span></button>
          </div>
        </div>
      )}

      {showGuestModal && activeGroup && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-md ${theme.card} p-5 space-y-4`}>
            <div className="flex items-center justify-between"><h3 className="font-black text-sm">لینک مشاهده مهمان (بدون نیاز به نصب)</h3><button onClick={() => setShowGuestModal(false)} className={theme.textMuted}><X className="w-5 h-5" /></button></div>
            <div className={`p-3 rounded-xl ${theme.subCard} text-xs font-mono text-center`} dir="ltr">https://donggo.tangie.ai/guest/{activeGroup.id}</div>
            <button onClick={() => copyToClipboard(`https://donggo.tangie.ai/guest/${activeGroup.id}\n\n${generateSettlementReportText()}`, 'لینک مهمان و خلاصه گروه کپی شد!')} className="w-full bg-emerald-600 text-white font-bold text-xs py-3 rounded-2xl flex items-center justify-center gap-2"><Copy className="w-4 h-4" /><span>کپی لینک مهمان + خلاصه</span></button>
          </div>
        </div>
      )}

      {showOcrModal && activeGroup && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-lg ${theme.card} overflow-hidden max-h-[90vh] flex flex-col`}>
            <div className={`p-4 border-b ${theme.border} flex items-center justify-between`}><div className="font-black text-sm flex items-center gap-2"><Receipt className="w-5 h-5 text-orange-500" /><span>اسکن هوشمند فاکتور (OCR)</span></div><button onClick={() => setShowOcrModal(false)} className={theme.textMuted}><X className="w-5 h-5" /></button></div>
            <div className="p-5 space-y-3 overflow-y-auto">
              {ocrItems.map((item) => (
                <div key={item.id} className={`p-3 rounded-2xl ${theme.subCard} space-y-2`}>
                  <div className="flex items-center justify-between text-xs font-extrabold"><span>{item.name}</span><span className="text-orange-500">{formatToman(item.price)} ت</span></div>
                  <div className="flex flex-wrap gap-1.5">
                    {activeGroup.members.map((m) => {
                      const active = (ocrSelections[item.id] || []).includes(m.id);
                      return <button key={m.id} onClick={() => toggleOcrMember(item.id, m.id)} className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${active ? 'bg-orange-500 text-white' : theme.secondaryBtn}`}>{m.name}</button>;
                    })}
                  </div>
                </div>
              ))}
            </div>
            <div className={`p-4 border-t ${theme.border} flex gap-2`}>
              <button onClick={() => setShowOcrModal(false)} className={`px-4 py-2.5 rounded-xl text-xs font-bold ${theme.secondaryBtn}`}>بستن</button>
              <button onClick={handleSaveOcrExpense} className={`flex-1 ${theme.primaryBtn} py-2.5 rounded-xl text-xs font-black`}>ثبت نهایی فاکتور در گروه</button>
            </div>
          </div>
        </div>
      )}

      {showAddMemberModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-md ${theme.card} p-5 space-y-4 max-h-[90vh] overflow-y-auto`}>
            <div className="flex items-center justify-between">
              <h3 className="font-black text-sm">افزودن عضو جدید به گروه</h3>
              <button onClick={() => setShowAddMemberModal(false)} className={theme.textMuted}><X className="w-5 h-5" /></button>
            </div>

            {contacts.length > 0 && (
              <div className="space-y-2">
                <div className={`text-[11px] font-bold ${theme.textMuted}`}>انتخاب سریع از دفترچه مخاطبین:</div>
                <div className="flex flex-wrap gap-1.5">
                  {contacts.map((c) => {
                    const already = activeGroup?.members.some((m) => m.name === c.name);
                    return (
                      <button
                        key={c.id}
                        type="button"
                        disabled={already}
                        onClick={() => handleAddContactToActiveGroup(c)}
                        className={`text-[11px] font-bold px-3 py-1.5 rounded-xl flex items-center gap-1 transition ${
                          already ? 'bg-emerald-500/15 text-emerald-600 opacity-70 cursor-default' : `${theme.subCard} hover:border-orange-400`
                        }`}
                      >
                        {already ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3 text-orange-500" />}
                        <span>{c.name}</span>
                        {c.bankName && <span className={`text-[10px] ${theme.textMuted}`}>({c.bankName})</span>}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className={`border-t ${theme.border} pt-3 space-y-2.5`}>
              <div className={`text-[11px] font-bold ${theme.textMuted}`}>یا ثبت عضو جدید:</div>
              <input value={newMemberName} onChange={(e) => setNewMemberName(e.target.value)} placeholder="نام عضو (مثلاً مهدی)" className={`w-full ${theme.input} rounded-xl px-3 py-2.5 text-xs`} />
              <input
                value={newMemberCard}
                onChange={(e) => {
                  const formatted = formatCardDigits(e.target.value);
                  setNewMemberCard(formatted);
                  const detected = detectBankFromCard(formatted);
                  if (detected && !newMemberBank) setNewMemberBank(detected);
                }}
                placeholder="شماره کارت ۱۶ رقمی (اختیاری)"
                dir="ltr"
                className={`w-full ${theme.input} rounded-xl px-3 py-2.5 text-xs tabular-nums text-left`}
              />
              <select
                value={newMemberBank}
                onChange={(e) => setNewMemberBank(e.target.value)}
                className={`w-full ${theme.input} rounded-xl px-3 py-2.5 text-xs font-bold`}
              >
                <option value="">انتخاب بانک (اختیاری)</option>
                {IRAN_BANKS.map((b) => (
                  <option key={b.name} value={b.name}>{b.name}</option>
                ))}
                <option value={CUSTOM_BANK_VALUE}>➕ سایر / ثبت دستی نام بانک</option>
              </select>
              {newMemberBank === CUSTOM_BANK_VALUE && (
                <input
                  value={newMemberCustomBank}
                  onChange={(e) => setNewMemberCustomBank(e.target.value)}
                  placeholder="نام بانک را دستی وارد کنید..."
                  className={`w-full ${theme.input} rounded-xl px-3 py-2.5 text-xs`}
                />
              )}
              <label className="flex items-center gap-2 text-[11px] font-bold cursor-pointer">
                <input type="checkbox" checked={saveMemberToContacts} onChange={(e) => setSaveMemberToContacts(e.target.checked)} />
                <span>ذخیره همزمان در دفترچه مخاطبین</span>
              </label>
            </div>

            <div className="flex gap-2 pt-1">
              <button onClick={() => setShowAddMemberModal(false)} className={`flex-1 ${theme.secondaryBtn} py-2.5 rounded-xl text-xs font-bold`}>بستن</button>
              <button onClick={handleAddMember} className={`flex-1 ${theme.primaryBtn} py-2.5 rounded-xl text-xs font-black`}>افزودن عضو</button>
            </div>
          </div>
        </div>
      )}

      {showContactModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-md ${theme.card} p-5 space-y-3`}>
            <div className="flex items-center justify-between">
              <h3 className="font-black text-sm">{editingContactId ? 'ویرایش مخاطب' : 'افزودن مخاطب جدید'}</h3>
              <button onClick={() => setShowContactModal(false)} className={theme.textMuted}><X className="w-5 h-5" /></button>
            </div>

            <div className="space-y-2.5">
              <div>
                <label className={`text-[11px] font-bold ${theme.textMuted} block mb-1`}>نام مخاطب *</label>
                <input value={contactName} onChange={(e) => setContactName(e.target.value)} placeholder="مثلاً محمد رضایی" className={`w-full ${theme.input} rounded-xl px-3 py-2.5 text-xs`} />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className={`text-[11px] font-bold ${theme.textMuted}`}>شماره کارت ۱۶ رقمی</label>
                  {detectBankFromCard(contactCard) && (
                    <span className="text-[10px] font-bold text-emerald-600">تشخیص خودکار: {detectBankFromCard(contactCard)}</span>
                  )}
                </div>
                <input
                  value={contactCard}
                  onChange={(e) => {
                    const formatted = formatCardDigits(e.target.value);
                    setContactCard(formatted);
                    const detected = detectBankFromCard(formatted);
                    if (detected && contactBank !== CUSTOM_BANK_VALUE) setContactBank(detected);
                  }}
                  placeholder="6104-3378-0000-0000"
                  dir="ltr"
                  className={`w-full ${theme.input} rounded-xl px-3 py-2.5 text-xs tabular-nums text-left`}
                />
              </div>

              <div>
                <label className={`text-[11px] font-bold ${theme.textMuted} block mb-1`}>بانک</label>
                <select
                  value={contactBank}
                  onChange={(e) => setContactBank(e.target.value)}
                  className={`w-full ${theme.input} rounded-xl px-3 py-2.5 text-xs font-bold`}
                >
                  <option value="">انتخاب بانک از لیست...</option>
                  {IRAN_BANKS.map((b) => (
                    <option key={b.name} value={b.name}>{b.name}</option>
                  ))}
                  <option value={CUSTOM_BANK_VALUE}>➕ سایر / ثبت دستی نام بانک</option>
                </select>
              </div>

              {contactBank === CUSTOM_BANK_VALUE && (
                <div>
                  <label className={`text-[11px] font-bold ${theme.textMuted} block mb-1`}>نام بانک (دستی)</label>
                  <input
                    value={contactCustomBank}
                    onChange={(e) => setContactCustomBank(e.target.value)}
                    placeholder="مثلاً بانک قرض‌الحسنه محلی"
                    className={`w-full ${theme.input} rounded-xl px-3 py-2.5 text-xs`}
                  />
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className={`text-[11px] font-bold ${theme.textMuted} block mb-1`}>شماره موبایل (اختیاری)</label>
                  <input
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder="09123456789"
                    dir="ltr"
                    className={`w-full ${theme.input} rounded-xl px-3 py-2.5 text-xs tabular-nums text-left`}
                  />
                </div>
                <div>
                  <label className={`text-[11px] font-bold ${theme.textMuted} block mb-1`}>یادداشت (اختیاری)</label>
                  <input
                    value={contactNote}
                    onChange={(e) => setContactNote(e.target.value)}
                    placeholder="مثلاً دوست دانشگاه"
                    className={`w-full ${theme.input} rounded-xl px-3 py-2.5 text-xs`}
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button onClick={() => setShowContactModal(false)} className={`flex-1 ${theme.secondaryBtn} py-2.5 rounded-xl text-xs font-bold`}>انصراف</button>
              <button onClick={handleSaveContact} className={`flex-1 ${theme.primaryBtn} py-2.5 rounded-xl text-xs font-black`}>
                {editingContactId ? 'ذخیره تغییرات' : 'ذخیره مخاطب'}
              </button>
            </div>
          </div>
        </div>
      )}

      {showAddGroupModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-md ${theme.card} p-5 space-y-4`}>
            <div className="flex items-center justify-between">
              <h3 className="font-black text-sm">ساخت گروه دونگ با قالب آماده</h3>
              <button onClick={() => setShowAddGroupModal(false)} className={theme.textMuted}><X className="w-5 h-5" /></button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {GROUP_TEMPLATES.map((tpl) => {
                const active = selectedGroupTemplateId === tpl.id;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => {
                      setSelectedGroupTemplateId(tpl.id);
                      if (!newGroupName.trim() || GROUP_TEMPLATES.some((t) => t.defaultTitle === newGroupName.trim())) {
                        setNewGroupName(tpl.defaultTitle);
                      }
                    }}
                    className={`p-3 rounded-2xl border text-right transition ${
                      active ? 'border-orange-500 ring-2 ring-orange-500/20 bg-orange-500/10' : `${theme.border} ${theme.subCard}`
                    }`}
                  >
                    <div className="text-xl mb-1">{tpl.emoji}</div>
                    <div className={`text-xs font-black ${theme.textMain}`}>{tpl.name}</div>
                    <div className={`text-[10px] ${theme.textMuted} mt-0.5 line-clamp-1`}>{tpl.desc}</div>
                  </button>
                );
              })}
            </div>
            <input
              value={newGroupName}
              onChange={(e) => setNewGroupName(e.target.value)}
              placeholder="نام گروه (مثلاً سفر کیش)"
              className={`w-full ${theme.input} rounded-xl px-3 py-2.5 text-xs`}
            />
            <div className="flex gap-2 pt-1">
              <button onClick={() => setShowAddGroupModal(false)} className={`flex-1 ${theme.secondaryBtn} py-2.5 rounded-xl text-xs font-bold`}>انصراف</button>
              <button onClick={handleAddGroup} className={`flex-1 ${theme.primaryBtn} py-2.5 rounded-xl text-xs font-black`}>ساخت گروه</button>
            </div>
          </div>
        </div>
      )}

      {showChallengeModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-md ${theme.card} p-5 space-y-4`}>
            <div className="flex items-center justify-between">
              <h3 className="font-black text-sm flex items-center gap-2"><Trophy className="w-5 h-5 text-amber-500" /><span>شروع چالش پس‌انداز</span></h3>
              <button onClick={() => setShowChallengeModal(false)} className={theme.textMuted}><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-2.5">
              {CHALLENGE_TEMPLATES.map((tpl) => (
                <div key={tpl.id} className={`p-4 rounded-2xl ${theme.subCard} flex items-center justify-between gap-3`}>
                  <div>
                    <div className={`text-sm font-black ${theme.textMain}`}>{tpl.emoji} {tpl.title}</div>
                    <div className={`text-[11px] ${theme.textMuted} mt-0.5`}>{tpl.desc}</div>
                    <div className="text-[11px] font-bold text-orange-500 mt-1">هدف نهایی: {formatToman(tpl.target)} تومان</div>
                  </div>
                  <button onClick={() => handleStartChallenge(tpl)} className={`${theme.primaryBtn} text-xs font-black px-3.5 py-2 rounded-xl shrink-0`}>شروع</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {showWrappedModal && (() => {
        const sortedCats = Object.entries(categoryExpenseMap).sort((a, b) => b[1] - a[1]);
        const topCat = sortedCats[0] || ['عمومی', 0];
        const saveRate = monthlyIncome > 0 ? Math.max(0, Math.round(((monthlyIncome - monthlyExpense) / monthlyIncome) * 100)) : 0;
        const totalGroupExpensesCount = groups.reduce((s, g) => s + g.expenses.length, 0);
        const personaMap = {
          کافه: { title: 'کافه‌گرد خوش‌ذوق', emoji: '☕', note: 'انرژی ماهت با قهوه و گپ دوستانه شارژ شده!' },
          غذا: { title: 'شکمو و خوش‌سلیقه', emoji: '🍕', note: 'بیشترین سرمایه‌گذاری‌ات روی حال خوب و غذای خوشمزه بود.' },
          سفر: { title: 'ماجراجوی اهل سفر', emoji: '🌲', note: 'خاطره‌سازی در سفر برایت اولویت اول بوده است.' },
          رفت‌وآمد: { title: 'همیشه در حرکت', emoji: '🚕', note: 'بخش مهمی از ماهت را در مسیر و قرارهای کاری گذراندی.' },
          'خرید خونه': { title: 'مدیر دقیق خانه', emoji: '🏠', note: 'حساب‌کتاب خونه و زندگی زیر ذره‌بین دقیق تو بوده.' },
        };
        const persona = personaMap[topCat[0]] || { title: 'مدیریت‌گر متوازن', emoji: '💎', note: 'تعادل خوبی بین درآمد و هزینه‌هایت حفظ کرده‌ای.' };
        const slides = [
          {
            bg: 'from-slate-900 via-indigo-950 to-orange-900',
            tag: 'گزارش مالی ماهانه من • ۱ از ۴',
            emoji: '✨',
            title: 'تصویر کلی ماه تو',
            big: `${saveRate.toLocaleString('fa-IR')}٪`,
            bigSub: 'نرخ پس‌انداز این ماهت',
            desc: `درآمد ثبت‌شده: ${showMoney(monthlyIncome)} تومان • هزینه ثبت‌شده: ${showMoney(monthlyExpense)} تومان`,
          },
          {
            bg: 'from-orange-600 via-rose-600 to-purple-900',
            tag: 'تیپ مالی ماه تو • ۲ از ۴',
            emoji: persona.emoji,
            title: persona.title,
            big: topCat[0],
            bigSub: `بیشترین دسته هزینه (${showMoney(topCat[1])} ت)`,
            desc: persona.note,
          },
          {
            bg: 'from-emerald-900 via-teal-800 to-slate-900',
            tag: 'کارنامه دونگ‌های گروهی • ۳ از ۴',
            emoji: '🤝',
            title: `${groups.length.toLocaleString('fa-IR')} گروه فعال`,
            big: myTotalDongBalance >= 0 ? `+${formatToman(myTotalDongBalance)} ت` : `${formatToman(Math.abs(myTotalDongBalance))} ت`,
            bigSub: myTotalDongBalance >= 0 ? 'طلبکار در کل گروه‌ها' : 'بدهکار در کل گروه‌ها',
            desc: `مجموعاً ${totalGroupExpensesCount.toLocaleString('fa-IR')} هزینه مشترک ثبت و مدیریت شده است.`,
          },
          {
            bg: 'from-amber-700 via-orange-600 to-slate-900',
            tag: 'قلک و جمع‌بندی نهایی • ۴ از ۴',
            emoji: '🐷',
            title: 'در حال ساختن آینده',
            big: `${showMoney(totalSavings)} ت`,
            bigSub: `مجموع پس‌انداز در ${savingsGoals.length.toLocaleString('fa-IR')} قلک`,
            desc: 'این خلاصه را با دوستانت به اشتراک بگذار یا در گروه تلگرام بفرست!',
          },
        ];
        const current = slides[wrappedSlide];
        const summaryText = [
          '✨ گزارش مالی ماهانه من با دونگ‌گو (DONG-GO)',
          `💎 تیپ مالی: ${persona.emoji} ${persona.title}`,
          `📊 نرخ پس‌انداز: ${saveRate}٪`,
          `🔥 بیشترین خرج: ${topCat[0]}`,
          `🤝 تراز دونگ‌ها: ${myTotalDongBalance >= 0 ? '+' : '-'}${formatToman(Math.abs(myTotalDongBalance))} تومان`,
          `🐷 مجموع قلک‌ها: ${formatToman(totalSavings)} تومان`,
          'ساخته‌شده با دونگ‌گو • محصولی از تانجی',
        ].join('\n');

        return (
          <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
            <div className={`w-full max-w-sm rounded-[32px] bg-gradient-to-br ${current.bg} text-white p-6 shadow-2xl relative overflow-hidden min-h-[460px] flex flex-col justify-between`}>
              <div className="space-y-4">
                <div className="flex gap-1.5">
                  {slides.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setWrappedSlide(idx)}
                      className={`h-1 flex-1 rounded-full transition-all ${idx <= wrappedSlide ? 'bg-white' : 'bg-white/25'}`}
                    />
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-white/80">{current.tag}</span>
                  <button onClick={() => setShowWrappedModal(false)} className="p-1.5 rounded-full bg-white/15 hover:bg-white/25 transition"><X className="w-4 h-4" /></button>
                </div>
              </div>

              <div className="text-center space-y-3 py-6">
                <div className="text-5xl">{current.emoji}</div>
                <div className="text-lg font-black">{current.title}</div>
                <div className="text-4xl font-black tracking-tight text-amber-200">{current.big}</div>
                <div className="text-xs font-bold text-white/85">{current.bigSub}</div>
                <p className="text-xs text-white/75 leading-relaxed pt-2 max-w-[260px] mx-auto">{current.desc}</p>
              </div>

              <div className="space-y-2.5">
                {wrappedSlide === slides.length - 1 && (
                  <button
                    type="button"
                    onClick={() => copyToClipboard(summaryText, 'خلاصه گزارش ماهانه کپی شد!')}
                    className="w-full bg-white text-slate-900 hover:bg-orange-50 py-3 rounded-2xl text-xs font-black flex items-center justify-center gap-2 shadow"
                  >
                    <Copy className="w-4 h-4" />
                    <span>کپی خلاصه برای اشتراک‌گذاری</span>
                  </button>
                )}
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={wrappedSlide === 0}
                    onClick={() => setWrappedSlide((s) => Math.max(0, s - 1))}
                    className="flex-1 bg-white/15 hover:bg-white/25 disabled:opacity-35 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1"
                  >
                    <ChevronRight className="w-4 h-4" />
                    <span>قبلی</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => (wrappedSlide < slides.length - 1 ? setWrappedSlide((s) => s + 1) : setShowWrappedModal(false))}
                    className="flex-1 bg-white/25 hover:bg-white/35 py-2.5 rounded-xl text-xs font-black flex items-center justify-center gap-1"
                  >
                    <span>{wrappedSlide < slides.length - 1 ? 'بعدی' : 'بستن'}</span>
                    {wrappedSlide < slides.length - 1 && <ChevronLeft className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {showChatDrawer && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex justify-end">
          <div className={`w-full max-w-md h-full ${isDark ? 'bg-[#0F172A]' : 'bg-white'} flex flex-col shadow-2xl`}>
            <div className={`p-4 border-b ${theme.border} flex items-center justify-between`}><div className="flex items-center gap-2 font-black text-sm"><MessagesSquare className="w-5 h-5 text-orange-500" /><span>چت هوشمند با حساب‌کتاب</span></div><button onClick={() => setShowChatDrawer(false)} className={theme.textMuted}><X className="w-5 h-5" /></button></div>
            <div className="flex-1 p-4 space-y-3 overflow-y-auto">
              {chatMessages.map((m, idx) => <div key={idx} className={`p-3.5 rounded-2xl text-xs leading-relaxed max-w-[85%] ${m.role === 'user' ? 'bg-orange-500 text-white mr-auto' : `${theme.subCard} ${theme.textMain} ml-auto`}`}>{m.text}</div>)}
              {chatLoading && <div className={`text-xs ${theme.textMuted}`}>در حال بررسی حساب‌ها...</div>}
            </div>
            <div className={`p-3 border-t ${theme.border} space-y-2`}>
              <div className="flex flex-wrap gap-1.5">{['موجودی واقعیم چقدره؟', 'بیشترین خرجم چی بوده؟', 'وضعیت دونگ‌هام چطوره؟'].map((q) => <button key={q} onClick={() => handleSendChat(q)} className={`text-[10px] font-bold px-2.5 py-1 rounded-lg ${theme.accentSoft}`}>{q}</button>)}</div>
              <div className="flex gap-2">
                <input value={chatInput} onChange={(e) => setChatInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSendChat()} placeholder="سوال مالی خود را بپرسید..." className={`flex-1 ${theme.input} rounded-xl px-3 py-2.5 text-xs`} />
                <button onClick={() => handleSendChat()} className={`${theme.primaryBtn} px-3.5 rounded-xl`}><Send className="w-4 h-4" /></button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
