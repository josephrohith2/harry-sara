# Harry & Sara Wedding Invitation Template

A photo-led, single-page wedding invitation template inspired by the supplied video. It is designed as one elegant, continuous scroll, with venue QR codes and an optional embedded Google Form for RSVP. The site itself has no backend; RSVP responses are handled by Google Forms.

## Customize the invitation

1. Edit the names, date, welcome copy, and event details in [index.html](./index.html).
2. The invitation now uses the couple's photos in the `assets` folder. Replace or update those files to change the hero, story gallery, video poster, ceremony/family images, or closing image. Keep the filenames referenced in [index.html](./index.html), or update the matching paths there.
3. Verify the ceremony and reception addresses, then update the Maps links in [index.html](./index.html) and matching QR destinations in [script.js](./script.js).
4. To show the embedded RSVP form and activate its QR code, set `GOOGLE_FORM_URL` in [script.js](./script.js) to the public Google Forms responder URL (the `/viewform` link, not the edit link). Ensure guests are allowed to respond. Until configured, the form section stays hidden and the RSVP QR displays a placeholder.
5. Adjust the warm ivory, blush, burgundy, and champagne palette and responsive layout in [style.css](./style.css), and update the page title and description in the `<head>` of [index.html](./index.html).

The invitation is static HTML, CSS, and JavaScript. RSVP submissions go directly to Google Forms; the website does not store responses.

## Deploy

### GitHub Pages

1. Upload `index.html`, `style.css`, `script.js`, and `README.md` to the root of a public GitHub repository.
2. Open **Settings → Pages** and choose **Deploy from a branch**, then select `main` and `/ (root)`.
3. Open the published URL on a phone to review the invitation.

### Vercel

Import the repository, choose the **Other** framework preset, and deploy with no build command or output directory.

## Notes

- Google Fonts and the QR-code library load from external hosts, so an internet connection is needed for those enhancements. Photos and video are served from the local `assets` folder.
- The couple photos and `couple-film.mp4` are stored locally in `assets`; the video is muted by default and guests can play it with the on-screen controls.
- Confirm venue names, addresses, and RSVP settings before sharing the invitation.
