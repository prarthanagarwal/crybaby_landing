# CryBaby landing page

The website for [CryBaby](https://crybaby.app), a small notebook for crying. The site as it was before version 2 of the app is on the `legacy-v1` branch.

Next.js, TypeScript and plain CSS. Pushing to `main` puts the site live through Vercel.

```bash
npm install
npm run dev
npm test && npm run lint && npm run build
```

| Where | What |
|---|---|
| `src/components/OneCry.tsx` | The first three parts of the home page: how much, what about, the day after |
| `src/app/globals.css` | All colours and styles |
| `src/art/`, `public/art/` | Dewy, the pictures and the badges, taken from the app |
| `src/app/get/` | Where the QR code leads: the right store for the phone |
| `src/app/page.tsx` | The other parts of the home page, and how many people use the app. Needs `SUPABASE_URL` and `SUPABASE_ANON_KEY` |
| `src/app/api/delete-account/` | Mails deletion requests. Needs `RESEND_API_KEY` |
