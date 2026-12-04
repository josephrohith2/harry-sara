# Harry & Sara Wedding Invitation Template

A photo-led, single-page wedding invitation template inspired by the supplied video. It is designed as one elegant, continuous scroll. It has scannable venue QR codes, but intentionally has no RSVP form, countdown, submission logic, or backend integration.

## Customize the invitation

1. Edit the names, date, welcome copy, and event details in [index.html](./index.html).
2. Replace the sample Unsplash photo URLs in [index.html](./index.html) with the couple's own approved, web-hosted photos. The large hero and closing photos are full-bleed backdrops; the three story photos form the gallery.
3. The ceremony and reception QR codes open Google Maps searches for the sample venues. Verify the addresses and update the map links in [index.html](./index.html) and the matching QR destinations in [script.js](./script.js) before publishing.
4. To activate the RSVP QR code, set `RSVP_URL` in [script.js](./script.js) to a WhatsApp link or RSVP form URL. Until then, the page shows a clearly marked placeholder. The template does not collect or send RSVP information itself.
5. Adjust the paper, ink, and champagne colors and responsive layout in [style.css](./style.css), and update the page title and description in the `<head>` of [index.html](./index.html).

All content is static HTML and CSS. The page does not collect guest information or send data anywhere.

## Deploy

### GitHub Pages

1. Upload `index.html`, `style.css`, and `README.md` to the root of a public GitHub repository.
2. Open **Settings → Pages** and choose **Deploy from a branch**, then select `main` and `/ (root)`.
3. Open the published URL on a phone to review the invitation.

### Vercel

Import the repository, choose the **Other** framework preset, and deploy with no build command or output directory.

## Notes

- Sample photos, Google Fonts, and the QR-code library load from external hosts, so an internet connection is needed to see them. Replace sample photos with approved images before sharing the invitation.
- Venue names and addresses in this template are sample content; verify them before publishing.
