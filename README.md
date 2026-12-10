# Sai Kumar — Talent Exchange

A responsive personal brand and professional networking website for Sai Kumar, focused on US IT staffing and bench sales recruitment.

## Files
- `index.html` — page structure and content
- `styles.css` — bold graphic visual system and responsive layouts
- `script.js` — mobile navigation, year and email-draft enquiry form
- `assets/sai-profile.webp` — original profile photo asset, copied without editing

## Preview locally
Open `index.html` in a browser, or run a local static server from this directory:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish on GitHub Pages
1. Upload/replace `index.html`, `styles.css`, `script.js`, and the `assets` folder in the repository root.
2. Keep GitHub Pages enabled for the `main` branch and `/ (root)`.
3. Wait for the Pages deployment to complete.

## Connect a custom domain
A domain name has not yet been selected. Once you register one, add the exact domain in **Repository → Settings → Pages → Custom domain**. GitHub will provide the DNS instructions for your domain type. At your domain registrar, add the required DNS records exactly as GitHub displays them, then enable **Enforce HTTPS** when it becomes available.

If using a subdomain such as `www.example.com`, configure the CNAME record to `Saikumar1945.github.io`. If using an apex/root domain such as `example.com`, use the A/AAAA records currently listed in GitHub's Pages documentation/settings. Do not guess DNS values; use GitHub's current instructions.

After the actual domain is known, create a `CNAME` file in the repository root containing only that domain. Do not add a placeholder CNAME file.

## Enquiry form and privacy
The candidate enquiry form opens a pre-addressed email draft to `Saikumaryadav124@gmail.com`. It does not send data to a server or store submissions. Visitors are advised not to submit identity, passport, visa or other sensitive documents.

## Before launch
- Confirm that the contact email and LinkedIn URL are current.
- Register and provide the chosen custom domain before adding a `CNAME` file.
- Test the website on mobile and desktop after publishing.
