<div align="center">
  <img src="./web/public/icon-512.png" alt="لوگوی دونگ‌گو" width="96" height="96" />
  <h1>دونگ‌گو | DONG-GO</h1>
  <p><strong>اپلیکیشن و وب‌سایت مدیریت دونگ گروهی، مالی شخصی و ثبت صوتی هوشمند فارسی</strong></p>
  <p>محصولی از گروه فناوری <strong>تانجی (TANGIE)</strong></p>
  <p>
    <a href="https://dong-go.pages.dev/">🌐 وب‌سایت و دونگ‌سنج آنلاین</a> ·
    <a href="https://dong-go.pages.dev/app.html">🚀 ورود به اپلیکیشن (PWA)</a> ·
    <a href="https://donggo-api.tangi.workers.dev/api/health">⚡ وضعیت API</a>
  </p>
</div>

---

## تصاویر محیط واقعی برنامه

| نمای وب‌سایت و دونگ‌سنج | نمای دسکتاپ اپلیکیشن | نمای موبایل (PWA / اندروید) |
| :---: | :---: | :---: |
| ![لندینگ‌پیج دونگ‌گو](./web/public/screenshots/landing-site.png) | ![داشبورد دسکتاپ دونگ‌گو](./web/public/screenshots/desktop-dashboard.png) | <img src="./web/public/screenshots/mobile-app.png" alt="نمای موبایل دونگ‌گو" width="220" /> |

---

## امکانات کلیدی

- **وب‌سایت معرفی با سئو کامل (`/`):** لندینگ‌پیج سریع با متاتگ‌های Open Graph، Twitter Card، `canonical`، `robots.txt`، `sitemap.xml`، داده‌های ساختاریافته JSON-LD (`WebApplication` و `FAQPage`) و **دونگ‌سنج آنلاین رایگان** بدون نیاز به ثبت‌نام.
- **ثبت هوشمند صوتی و متنی فارسی:** تحلیل محاوره‌ای هزینه‌ها (مانند «دیشب ۴۵۰ تومن پول شام دادم، من و علی و رضا بودیم ولی رضا ۵۰ تومن کمتر خورد») با موتور آفلاین‌فرست و پشتیبانی از **Cloudflare Workers AI**.
- **تقسیم دقیق و تسویه بهینه:** موازنه خودکار رُندسازی مبالغ و الگوریتم ساده‌سازی بدهی برای رسیدن به **کمترین تعداد کارت‌به‌کارت**.
- **دفترچه مخاطبین و کارت‌های بانکی:** لیست کامل بانک‌های ایرانی + ثبت دستی نام بانک، **تشخیص خودکار بانک از ۶ رقم اول کارت (BIN)**، جستجو، کپی یک‌کلیکه شماره کارت و اتصال مستقیم به گروه‌ها.
- **قالب‌های آماده گروه:** سفر، هم‌خانه، دانشگاه، خرج شرکت و تولد همراه با دکمه‌های ثبت سریع هزینه‌های پرتکرار.
- **مالی شخصی، بودجه‌بندی و چالش پس‌انداز:** مدیریت کارت‌ها، اقساط، قلک‌ها، **چالش‌های ۲۱ روزه و ۵۲ هفته‌ای**، نمودارها و میانبرهای یک‌لمسی.
- **گزارش مالی ماهانه (سبک Spotify Wrapped):** خلاصه تعاملی ۴ اسلایدی با تیپ مالی ماه، نرخ پس‌انداز، تراز دونگ‌ها و متن آماده اشتراک‌گذاری.
- **قفل امنیتی دوحالته:** پشتیبانی از **رمز عددی ۴ رقمی (PIN)** و **الگوی ۳×۳ (Pattern Lock)**.
- **تجربه کاربری و ۵ تم اختصاصی:** شامل تم گرم و گربه‌ای **تانجی** (با گربه خوابیده روی کارت اصلی)، سایدبار باز و بسته شونده با کلیک روی لوگو و منوی موبایل Floating Bottom Bar + Bottom Sheet.
- **خروجی و حریم خصوصی:** ذخیره‌سازی محلی آفلاین‌فرست، حالت حریم خصوصی (مخفی‌کردن ارقام)، خروجی اکسل (CSV) و بکاپ/بازیابی JSON.

---

## ساختار پروژه

```text
DONG-GO/
├── web/                  # وب‌سایت سئوشده (index.html) + اپلیکیشن React/PWA (app.html)
│   ├── public/           # آیکون‌های PWA و بازار (512/192/SVG)، robots.txt، sitemap.xml
│   ├── src/              # کد اصلی اپلیکیشن (App.jsx, index.css, services/)
│   └── .env.example      # نمونه تنظیم آدرس پیش‌فرض Cloudflare Worker AI
├── worker/               # بک‌اند Cloudflare Workers + Hono + Workers AI + D1
│   ├── schema.sql        # ساختار جداول دیتابیس D1
│   ├── wrangler.toml     # تنظیمات دیپلوی Worker و D1
│   └── src/              # API و منطق aiParser.ts
├── shared/               # الگوریتم مشترک ساده‌سازی بدهی (debtSimplifier.ts)
└── SETUP_AND_DEPLOY.md   # راهنمای سریع اجرا و دیپلوی
```

---

## اجرای محلی

```bash
cd web
npm install
npm run dev
```

- لندینگ‌پیج و دونگ‌سنج آنلاین: `http://localhost:5173/`
- اپلیکیشن وب: `http://localhost:5173/app.html`

---

## بیلد و دیپلوی روی کلادفلر

### فرانت‌اند (Cloudflare Pages)
```bash
cd web
cp .env.example .env
# مقدار VITE_WORKER_API_URL را با آدرس ورکر خودتان تنظیم کنید
npm run build
npx wrangler pages deploy dist --project-name=dong-go
```

### بک‌اند (Cloudflare Workers AI + D1)
```bash
cd worker
npm install
npx wrangler login
npx wrangler d1 create donggo-db
# مقدار database_id را در worker/wrangler.toml قرار دهید
npx wrangler d1 execute donggo-db --remote --file=./schema.sql
npx wrangler deploy
```

---

## ساخت خودکار نسخه‌های اندروید، ویندوز و لینوکس (GitHub Actions)

این مخزن دارای دو ورک‌فلو خودکار است که بدون نیاز به نصب Android Studio یا Electron روی سیستم شما، فایل‌های نصبی را در تب **Actions** گیتهاب تولید می‌کنند:

- **اندروید (APK):** فایل `.github/workflows/build-apk.yml` → خروجی `dong-go-android-apk` (`app-debug.apk`)
- **ویندوز (`.exe`):** فایل `.github/workflows/build-desktop.yml` → خروجی `dong-go-windows-exe` (`DONG-GO-Setup-1.0.0.exe`)
- **لینوکس (`.AppImage` / `.deb`):** فایل `.github/workflows/build-desktop.yml` → خروجی `dong-go-linux`

برای دریافت فایل‌های نصبی کافی است به تب **Actions** در همین ریپازیتوری بروید، آخرین اجرای موفق را باز کنید و از بخش **Artifacts** فایل مورد نظر را دانلود کنید.

### ساخت دستی اندروید (Capacitor)
```bash
cd web
npm install @capacitor/core @capacitor/cli @capacitor/android
npm run build
npx cap add android
npx cap sync android
npx cap open android
```

### ساخت دستی دسکتاپ (Electron)
```bash
cd web && npm run build
cd ../desktop && npm install
npm run dist:win    # ساخت فایل exe ویندوز
npm run dist:linux  # ساخت AppImage و deb لینوکس
```

---

## مجوز و سازنده

طراحی و توسعه‌یافته برای مجموعه **تانجی (TANGIE)** — **دونگ‌گو (DONG-GO)**.
