# Hevar Beauty Salon

Static website for the ladies’ beauty salon in Al Mu’tarid, Al Ghail, Al Ain.

## Pages

- `about.html`
- `contact.html`
- `faq.html`
- `index.html`
- `inspiration.html`
- `process.html`
- `products.html`
- `services/bridal-makeup-henna.html`
- `services/facials-hammam.html`
- `services/hair-colour.html`
- `services/hair.html`
- `services/nails.html`
- `services/threading-brows.html`
- `services.html`

Vercel serves `404.html` at missing URLs. Only the 14 content pages appear in the sitemap.

## Deployment

Import the repository into Vercel with the **Other** framework preset. Select the repository root, leave the install and build commands empty, and use `.` for the output directory.

The site origin is https://hevar-beauty-salon.vercel.app/. To switch domains, run the following command and redeploy.

```sh
node scripts/set-site-url.mjs https://real-domain
```

The script updates the HTML metadata, sitemap, robots.txt and this README. Repeating the command with the same origin leaves those files unchanged.

## Mobile loading

Each photograph has responsive WebP variants, srcset, sizes, alt text and explicit width and height. Each photographic hero has a matching high-priority preload and fetchpriority="high". Images below the hero use lazy loading and asynchronous decoding. The shared stylesheet serves local WOFF2 fonts with font-display: swap, including the Arabic name subset. The site script is deferred. Use new filenames when replacing immutable assets.

## Owner notes

The owner still needs to confirm WhatsApp number **050 216 1150**. By choice, the site links to “Read our reviews on Google” and omits the numeric star rating. Images labelled “Style inspiration” are visual references and do not show the client’s work.
