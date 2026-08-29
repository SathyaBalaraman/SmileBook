# Smilebook — Photography & Films

A production-oriented React prototype for a premium editorial wedding photography and cinematography studio. It includes the public website, an authenticated local CMS, original project-local imagery, persistent enquiries, favourites and route-stable music playback.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`, then preview it with `npm run preview`.

## Demo CMS

- URL: `/admin/login`
- Email: `admin@smilebook.demo`
- Password: `SmileBook@123`

This is deliberately demo-only authentication. The credentials live in `src/config/demo.ts`; never use this mechanism for production.

## Media structure

Project media lives under `public/media/`:

- `images/` — story, gallery and portrait images
- `posters/` — film posters
- `videos/` — optional desktop/mobile hero video files
- `music/` — an optional licensed soundtrack

CMS records store only public paths (for example `/media/images/story-cover.jpg`) or external URLs. Binary media is never placed in localStorage. Add client files to those folders, then update paths from the relevant admin editor. The included demo photographs are original generated assets created for this prototype.

## Local CMS architecture

`src/storage/localStorage.ts` is the only low-level browser-storage adapter. Repositories in `src/repositories/` own persistence, and `src/services/dataService.ts` presents data to the application context. All keys use the `smilebook_` prefix and seed automatically on first use. Admin changes update context immediately, so published public pages update without a reload. “Reset Demo Data” is available in Site Settings.

To move to Firestore, implement repositories with the same `get/save/reset` responsibilities, switch `dataService` to async calls, and leave page/component code unchanged. Add Firestore security rules and server-side validation before launch.

## Production integrations

- **Firebase Auth:** replace `AuthContext` and the demo credential check with Firebase session listeners; keep the protected route as the UI boundary.
- **ImageKit:** replace the internals of `ResponsiveImage` with URL transformations for AVIF/WebP, width-based `srcSet`, LQIP/blur placeholders and signed uploads. Entity models already store paths rather than binaries.
- **Vimeo / YouTube:** film records accept provider and URL. Heavy iframes are created only when a viewer opens `VideoModal`. For private films, use provider privacy/domain controls.
- **Hero video:** set desktop and mobile paths in Homepage CMS. Reduced-motion, Save-Data/2G and playback errors automatically fall back to the poster.
- **Music:** place a licensed file in `public/media/music`, configure its path in Admin → Music, and enable the player. A single `Audio` instance lives in `MusicProvider`, so it survives route navigation. It never autoplays with sound.
- **Serverless APIs:** move enquiry submission, email alerts, CSV generation and privileged mutations to Vercel Functions; keep the current service methods as client adapters.

## Deployment to Vercel

Import the repository, select the Vite preset, use `npm run build`, and publish `dist`. Configure an SPA rewrite to `/index.html` for all non-file routes. Add the real canonical host to `sitemap.xml`, `robots.txt` and SEO settings.

## Notes

The gallery discourages casual dragging/context-menu saving for a graceful portfolio experience; this is not true image protection. Production protection requires appropriate licensing, CDN rules, access controls and optional watermarking. Replace all demo contact details, sample prices and provider URLs before launch.
