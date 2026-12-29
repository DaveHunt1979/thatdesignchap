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

## v0.3 launch polish
- The contact page now includes a public professional LinkedIn link plus an optional public-facing email with a copy button. Set VITE_CONTACT_EMAIL in Vercel's project environment variables to publish your chosen address. No form backend, collection of visitor data or account credentials is needed. Redeploy after changing the variable.
- A branded 1200×630 social sharing image is included, along with Open Graph metadata. If you move to a custom domain, update the og:image URL in index.html.
- Videos retain the branded poster while buffering. Footer navigation and clearer upcoming FireSign demo and Acrobat tutorial sections are included.
- The January tutorial is a preview only until actual screenshots and final publication are available. The FireSign demo is not yet active; no production system or client data is connected.
- noindex remains until you decide to launch officially and confirm client artwork is cleared. To enable search indexing, remove the robots meta tag in index.html and redeploy.

## v0.3.0 — FireSign browser demonstration and confirmed contact
- Public contact address confirmed by Dave: davehunt79@gmail.com. It is the default contact address; VITE_CONTACT_EMAIL can still override it in Vercel.
- New /tools/firesign-demo is a self-contained guided simulation. Choose an illustrative 300×100/150/200 mm layout, edit fictional sign rows, arrows, style and quantity, confirm review, generate a visual sample, and download a demo A4 PDF job sheet or CSV.
- The demonstration does not upload anything, make an API request, invoke InDesign or use live project data. Both downloads are clearly marked demo-only, not for print/production or safety use. Styles are illustrative rather than exact proprietary templates.
- Main site and demo use the same identity. Vercel deep-link route included.
- The real January Acrobat tutorial still awaits the four verified screenshots. Noindex remains until the owner wants to launch officially and confirms artwork clearance.

To update the existing repository, unzip the cumulative update and upload the contents of the inner folder to the root of the existing repo; GitHub replaces the matching files and Vercel redeploys. Unchanged assets from V2 stay in place.

## v0.4.0 — scanned survey samples
The sample survey stage now offers Maple Court, Oak Court and Willow House. Each is based on a recent real scanned L4L survey-form layout, with all original client, building, postcode, sign entries, notes, surveyor and date information removed and replaced with fictional entries. The original scan PDFs and filenames are not included. Each sample is supplied as a flattened JPEG and raster-only PDF with fresh fictional metadata. The browser preloads the matching highlighted entries, not real OCR results; visitors can then modify the sample layout and review the values before producing watermarked PDF/CSV demonstration outputs.

This cumulative update supersedes earlier V3 update ZIPs and can be uploaded to the root of the existing GitHub repository (whether V2 or V3 is deployed). Vercel can rebuild automatically. The verified public Gmail contact, site polish, demo route and Adobe assets are preserved.

## v0.5 — InDesign-style FireSign artwork
The demo has been restyled against the actual GR and BK InDesign export examples: square panel, white reveal, bold Flats heading, large separate flat numbers and wide arrows. The preview, standalone 300 × 100/150/200 mm vector sample PDF, and A4 sample job sheet share one layout engine. Green and black keyline variants are available. Standard Helvetica-compatible lettering substitutes for the original licensed production typeface. Demo-only labelling sits in the paper margin. These files are examples, not production artwork or a live InDesign export.

For the existing GitHub project, unzip the v0.5 update and upload the contents of the inner folder to the existing repository root, replacing matching files. This cumulative update includes all v0.3/v0.4 changes and the new artwork engine; no need to re-upload earlier patches.

## v0.6 — Genuine sign artwork examples
The default examples now use individual, non-identifying actual InDesign-exported sign pages as vector outlines, preserving precisely the lettering, arrow and artwork geometry. The original PDFs, source document metadata and original font programs are not bundled. The three adapted sample scans match these isolated generic examples and use fictional job names. Unedited samples download their exact artwork as a full-size vector PDF; the A4 job sheet embeds the same artwork. Changing wording, arrows, size or variant uses a visibly labelled illustrative preview, with a restore-original button. Quantity changes retain the original artwork. Everything remains demo-only. This cumulative update replaces earlier ZIPs.
