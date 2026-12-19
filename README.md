# phuockhanhle.github.io

Personal site and CV of Phuoc Khanh Le, machine learning engineer.
English at <https://phuockhanhle.github.io>, French at <https://phuockhanhle.github.io/fr/>.

Built on [Magic Portfolio](https://github.com/once-ui-system/magic-portfolio) by
[Once UI](https://once-ui.com) (CC BY-NC 4.0, see `LICENSE`), adapted to a static export for
GitHub Pages.

## Edit the content

- Profile, home page, about page, skills: `src/resources/content.en.tsx` and `content.fr.tsx`
- Project pages: `src/app/work/projects/*.mdx` (English) and `projects-fr/*.mdx` (French).
  The `subtitle` is shown under the title; `publishedAt` only sets the order (newest first).
- Diagrams and the social preview image: `public/images/`
- CV files: `public/cv/`
- Look and enabled pages: `src/resources/once-ui.config.ts`

## Run locally

```bash
npm ci
npm run dev                     # English
NEXT_PUBLIC_LOCALE=fr npm run dev   # French
./build-pages.sh                # full static build into ./site
```

## Deploy

Every push to `main` builds both languages and publishes them with GitHub Actions
(`.github/workflows/deploy.yml`). In the repository settings, Pages → Source must be
set to **GitHub Actions**.
