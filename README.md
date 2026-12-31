# دونگ‌گو | DONG-GO

اپلیکیشن و وب‌سایت **دونگ‌گو** (محصولی از **تانجی | TANGIE**) برای مدیریت دونگ گروهی، مالی شخصی، ثبت صوتی و متنی فارسی، اسکن فاکتور (OCR)، تحلیل پیامک بانکی، بودجه‌بندی ماهانه و تسویه حساب هوشمند.

## ساختار پروژه

- `web/` — وب‌سایت لندینگ سئوشده (`index.html`) + اپلیکیشن React/PWA (`app.html`)
- `worker/` — بک‌اند Cloudflare Workers + Hono + Cloudflare Workers AI + دیتابیس D1
- `shared/` — منطق مشترک ساده‌سازی بدهی (`debtSimplifier.ts`)

## اجرای سریع روی سیستم

```bash
cd web
npm install
npm run dev
```

- لندینگ سئوشده: `http://localhost:5173/`
- اپلیکیشن: `http://localhost:5173/app.html`

## ساخت نسخه نهایی (Production Build)

```bash
cd web
npm run build
npm run preview
```

## دیپلوی روی Cloudflare Pages

```bash
cd web
npm run build
npx wrangler pages deploy dist --project-name=dong-go
```

## دیپلوی بک‌اند Cloudflare Worker + D1

```bash
cd worker
npm install
npx wrangler login
npx wrangler d1 create donggo-db
# آیدی دیتابیس را در worker/wrangler.toml قرار دهید، سپس:
npx wrangler d1 execute donggo-db --remote --file=./schema.sql
npx wrangler deploy
```

## ویژگی‌ها

- **سایت معرفی با سئو کامل**: متاتگ‌های Open Graph / Twitter، `canonical`، `robots.txt`، `sitemap.xml` و داده‌های ساختاریافته JSON-LD (`WebApplication` و `FAQPage`)
- **ثبت هوشمند صوتی و متنی فارسی** (آفلاین‌فرست + پشتیبانی از Cloudflare Workers AI)
- **تقسیم دونگ دقیق و الگوریتم ساده‌سازی بدهی** با حداقل تعداد کارت‌به‌کارت
- **مدیریت مالی شخصی**: کارت‌ها، بودجه‌بندی ماهانه، اقساط، قلک‌های پس‌انداز، نمودارها و میانبرهای یک‌لمسی
- **تحلیل پیامک بانکی ایران** و شبیه‌ساز نوتیفیکیشن بانکی
- **خروجی اکسل (CSV)**، بکاپ کامل **JSON**، قفل امنیتی **PIN ۴ رقمی** و **۵ تم اختصاصی**
