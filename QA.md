# Verification (29 December 2026)
- Production build succeeded (Vite 6.4.1).
- All ten routes tested in Chromium at desktop and mobile widths; images loaded, no JavaScript or HTTP errors.
- Homepage autoplay, manual pause/play and the internal-page logo animation tested; reduced-motion preference stops autoplay.
- Mobile menu and case study navigation tested.
- Final layout checked for horizontal overflow at 320, 390, 768, 1024 and 1440 pixels.
- MP4 files independently decoded at 1920 × 1080, 30fps, no audio.
- Vercel deployment itself is not tested because this source is intentionally not published. Confirm private preview on your own Vercel project before releasing.

## v0.2 credential update
Production build succeeded. Home, Adobe and About checked at widths 320, 390, 768 and 1440 pixels; all five credential images loaded and no horizontal overflow. Original individual badges from Adobe's Credly listings and official certified-professional lockup. Community Expert lockup displayed from matching reference asset; no unrelated details from the work-signature photo are included.

## v0.3 launch-polish update
Production build passed. Contact, Tools, About and Adobe routes checked at 320, 390, 768, 1440 px. LinkedIn link and optional mailto/copy email verified with a test-only address, then production build restored with no test email. Video buffering poster and pause/replay controls worked. Social sharing art checked at 1200×630. The real January tutorial remains in preparation until genuine screenshots are provided; noindex remains until launch approval.

## v0.3.0 FireSign demo & email
- Desktop and mobile review, build, output and reset flows checked at 320, 390, 768 and 1440 pixels. Review gate requires valid wording and checkbox; edited data shown in preview.
- Browser-generated PDF was decoded by MuPDF; generated CSV checked against reviewed rows, quantity, style and arrows. Both are marked demo-only.
- Exact confirmed public contact email, mailto button and clipboard button verified.
- No live service connection or external client data used. Vercel deployment not performed by the assistant.

## v0.4.0 anonymised scan update
- Three representative first-page scanned form layouts visually checked. Header, original cell contents and bottom notes replaced; source filenames and originals omitted.
- All 3 sanitized PDFs created from raster only; no original PDF metadata or hidden text. Visual and OCR privacy checks did not find original site/client/address labels.
- All three survey choices, pre-filled highlighted data, PDF links, review, generation, output and reset tested at 320, 390, 768 and 1440 px. PDF and CSV exports parsed and checked for matching fictional job IDs, building names, directions and rows.
