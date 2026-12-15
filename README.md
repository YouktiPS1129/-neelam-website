# NEELAM Fine Jewellery — Website starter

A responsive, premium editorial-style static website for NEELAM Fine Jewellery.

## Run locally

No build step is required. Open `index.html` in a browser, or run a local static server from this directory:

```bash
python -m http.server 8080
```

Then visit http://localhost:8080.

## Customize before launch

1. Replace the sample jewellery photography with the shop's own product photographs.
2. Replace the generic WhatsApp links (`https://wa.me/?text=...`) with the shop's WhatsApp number in international format, without `+` or spaces.
3. Update showroom address, opening hours, phone number and contact details in `index.html`.
4. Update product names, IDs, purity and descriptions to match actual stock. Sample products and details are illustrative only.
5. Add the shop's real Google Maps link and social media links.

## Notes

- Product imagery is loaded from Unsplash and requires an internet connection.
- Google Fonts are loaded remotely; fallback fonts are included.
- This first release is a static showcase website. It does not yet include an admin panel, database-backed product catalogue, checkout or payment processing.
- Product enquiries open WhatsApp with a prefilled message. Configure the shop number before publishing.
