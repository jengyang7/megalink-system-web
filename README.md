# Megalink System — Website

Marketing site for **Megalink System Computer Service** in Taman Daya, Johor Bahru (since 1992).

Built with Next.js 14 (App Router), TypeScript, and Tailwind CSS. Multi-language (English / 中文 / Bahasa Melayu) with language preference saved in localStorage.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Deploy to Vercel

Either import this repo in the Vercel dashboard, or deploy from CLI:

```bash
npm install -g vercel
vercel
```

No environment variables are required.

## Project structure

```
app/            App Router entry (layout, page, globals.css)
components/    Header, Hero, Services, About, Contact, Footer, LanguageSwitcher, FloatingWhatsApp
lib/           i18n dictionary + LanguageProvider context
public/        Logo SVGs (full + mark)
```

## Editing copy

All translations live in [`lib/i18n.ts`](lib/i18n.ts). Update keys under `en`, `zh`, or `ms` — the site re-renders automatically.

## Contact

- **Mr Kong** · +60 19-773 2988 (phone / WhatsApp)
- 17, Jln Sagu 15, Taman Daya, 81100 Johor Bahru
- [Facebook](https://www.facebook.com/p/Megalink-System-Computer-Service-100054648151372/)
# megalink-system-web
