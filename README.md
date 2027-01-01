# Surakshagrid Security website

Next.js static site: 1 homepage + 10 service pages.

## Run on your computer
1. Install Node.js 20 or newer from nodejs.org
2. Open this folder in VS Code, then open a terminal
3. `npm install`
4. `npm run dev` and open http://localhost:3000

## Put it online (Vercel)
1. Push this folder to a new GitHub repository
2. On vercel.com choose Add New > Project and import the repository
3. Add the environment variable `NEXT_PUBLIC_SITE_URL` (your live address, e.g. https://yourdomain.com)
4. Deploy

`NEXT_PUBLIC_SITE_URL` switches on canonical links, social preview images and the sitemap.
For other hosts, run `npm run build` and upload the contents of `out/`.

## Edit content
- Company details: `lib/site.js`
- Services, FAQs, page layouts: `lib/services.js`
- Homepage: `app/page.js`
- 3D site models: `components/scenes.js`
