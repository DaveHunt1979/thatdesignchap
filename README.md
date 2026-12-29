# That Design Chap — Vercel-ready portfolio draft
Dave Hunt's black / electric lime personal brand. React + Vite, static front end; no accounts, backend, trackers or external assets.

## Local preview
Use Node 20.19+ (or a supported newer LTS release):
```bash
npm ci
npm run dev
```
Open the local URL shown by Vite.

```bash
npm run build
npm run preview
```
The production studio build is in `dist/`.

## Your Vercel setup
1. Create a **private** Git repository for the source and push this folder to it.
2. Import it to your Vercel project. The supplied `vercel.json` sets the Vite framework, build command, output directory and SPA deep-link routing.
3. Enable your existing deployment protection/private preview first. **Do not publish the draft publicly yet.** The noindex tag is not access control.
4. Set the optional `VITE_CONTACT_EMAIL` variable to the business email you want visitors to see, then redeploy. Do not put secret keys in VITE_ variables.
5. Review the design on desktop and mobile and check each case study. Before making it public, confirm your permission to publicly display selected Millwall artwork, L4L branding and FireSign information, replace the illustrative extension diagram with your own approved screenshot/demo if desired, and finalise the Adobe tutorial once the real screenshots are available. The challenge has its own publication/submission requirements; this draft does not count as submission. Remove the noindex meta tag in index.html only when ready to go live.

## Contents
- Homepage: widescreen muted 17.8-second showreel in the lime hero.
- Work plus separate Millwall, signage and brand/print case pages.
- Tools: L4L FireSign Next, illustrated workflow, no software downloads or installers.
- Adobe: tutorial collection and January Acrobat tutorial preparation page.
- About and Contact.
- Shared 4.5-second animated D logo sting on each internal page. All video plays once, can be paused/replayed, uses a still poster, and respects reduced-motion settings.
- Project artwork, exact SVG logos, self-hosted Space Grotesk fonts and muted H.264 videos are bundled in public/media. Font license included.

The source is set up to be editable in VS Code. Change page copy and the project list in src/main.jsx, the palette and layouts in src/style.css, and replace assets in public/media. This is a private draft; no deployment or account changes have been made.

## Credential update (v0.2)
The home, Adobe and About pages now include the two Adobe credential lockups and the three Certified Professional badges confirmed by Dave's work signature. Badge artwork is kept in its original Adobe colours. The three individual badge graphics are the issuer's public Credly graphics, not personalized verification links; before public launch, you can add the links to your individual Credly credential pages if you have them.

Assets: Adobe Certified Professional lockup from [Adobe's official certification FAQ](https://certifiedprofessional.adobe.com/en/faq); Illustrator, InDesign and Photoshop badges from Adobe's Credly badge templates. Community Expert lockup matches the supplied signature and the reference graphic published by Adobe Community Expert Gill Prince (https://www.gillprince.com/single-post/adobe-community-expert-for-lightroom); its neutral background has been isolated for display. Adobe encourages holders to display their community badge (https://helpx.adobe.com/community/community-experts.html). Replace it with your official original file if available.
