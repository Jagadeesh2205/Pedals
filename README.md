# PEDALS

PEDALS is a responsive, static-first storefront for the electric and everyday cycle rental pilot. It is built with plain HTML, CSS, and JavaScript so it can be previewed locally or deployed to a static host without a build step.

## Preview

Open `index.html` directly, or serve the project folder with a local web server:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Launch settings

Edit `config.js` before launch:

- Set `whatsappNumber` to the PEDALS business WhatsApp number in international digits-only format, including country code.
- Update `launchCity` when the service area is confirmed.
- Replace the sample bike names, descriptions, and `rates` with approved rental models and prices.

The site labels rates as indicative and asks the PEDALS team to confirm availability, final price, and pickup details. The request form prepares a WhatsApp message with the rider's name, email, phone, selected cycle, city, date, and rental period. It does not upload or store identity documents; verification instructions are provided in the WhatsApp conversation.

## Current scope

- Filterable rental catalogue for electric, geared, single-speed, and step-through cycles.
- Date and rental-period selection, indicative hourly / daily / weekly / monthly pricing, and a responsive booking request dialog.
- WhatsApp click-to-chat handoff with a manual copy-message fallback until the business number is configured.
- Brand-specific animated city cycling scene with a reduced-motion setting.
- Repair and doorstep pickup/drop-off support information, subject to service-area confirmation.

There is no account backend, payment flow, or live availability feed in this first website version. Rental requests are confirmed by the PEDALS team through WhatsApp.
