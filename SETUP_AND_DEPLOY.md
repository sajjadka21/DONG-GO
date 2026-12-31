# راهنمای اجرا و انتشار «دونگ‌گو | DONG-GO» (محصولی از تانجی)

## ۱. اجرای سریع روی لپ‌تاپ
```bash
cd web
npm install
npm run dev
```
- سایت معرفی (SEO Landing): `http://localhost:5173/`
- اپلیکیشن وب (PWA): `http://localhost:5173/app.html`

## ۲. دیپلوی بک‌اند رایگان (Cloudflare Workers AI + D1)
```bash
cd worker
npm install
npx wrangler login
npx wrangler d1 create donggo-db
# آیدی دیتابیس را در worker/wrangler.toml قرار دهید، سپس:
npx wrangler d1 execute donggo-db --remote --file=./schema.sql
npx wrangler deploy
```

## ۳. انتشار سایت و PWA روی Cloudflare Pages
```bash
cd web
npm run build
npx wrangler pages deploy dist --project-name=dong-go
```

## ۴. ساخت فایل نصبی APK اندروید (Capacitor)
```bash
cd web
npm install @capacitor/core @capacitor/cli @capacitor/android
npm run build
npx cap add android
npx cap sync android
npx cap open android
```
در Android Studio از منوی Build > Build APK(s) فایل نصبی را بگیرید.
