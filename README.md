# HillSpring Crafts – Custom Product Design Tool

A browser-based canvas editor for designing custom commemorative products. Customers build their design visually and either download it as an SVG or submit it as a quote request.

## What it does

The tool lets users compose a design from coins, country outlines, shapes, text, and uploaded images on a resizable canvas. The finished design can be exported as a vector SVG file or sent directly to HillSpring Crafts as a quote request.

## Guided builder (`builder.js`)

`builder.js` is a separate, self-contained page that wraps the **same editor engine** in a guided, assistant-led experience for first-time customers. It contains a verbatim copy of `editor.js` plus an additive scripted "Coach" overlay — a floating, collapsible bubble that walks the customer through seven steps:

1. **Welcome & occasion** — gift, travel memento, collection, milestone (optional)
2. **Choose the holder** — Rectangle, Circular, a Country outline, or an uploaded SVG, plus size
3. **Pick the material** — wood finish or plastic colour
4. **Add coins** — currency, denominations, and quantities at real-world diameters
5. **Arrange** — tidy coins into a grid / circle / rows *inside the holder shape*, or type your own number of coins in a row and in a column
6. **Personalize** — engraving text, a country outline or your own uploaded SVG shape, shapes, or an uploaded logo (optional)
7. **Review & request** — plain-language summary, then Download SVG or Request a Quote (pre-filled)

The assistant only guides — at every step the full editor canvas and toolbar stay editable, the customer can jump between steps freely, and progress auto-saves to the browser (`localStorage`) with a **Start over** option. No AI and no backend; it is deployed exactly like the other tools.

> **Maintenance:** the engine region of `builder.js` is a byte-for-byte copy of `editor.js`. Don't hand-edit it — when `editor.js` changes, re-paste it into the region below the `ENGINE` marker. Only the appended `COACH` region is hand-maintained.

## Features

**Templates**
- Rectangle Coin Display
- Circular Coin Display
- Pressed Penny Collection

**Coins** (accurate real-world diameters in mm)
- Euro coins: 0.01 € – 2 €
- US Dollar coins: 1 ¢ – $1
- UK Pound coins: 1p – 2£ (20p and 50p rendered in their correct heptagonal shape)

**Country Outlines**
- USA, UK, Australia, Canada, Germany, Italy
- Available as filled solid or stroke outline
- Any other country, continent or US state through the search box
- Ten maps that come with their region borders, also through the search box: "USA with states" (Alaska and Hawaii as insets), "USA with states (lower 48)", and "… with regions" for Australia, Brazil, Canada, China, India, Indonesia, Russia and South Africa. Each is a group of an outline and border lines; Ungroup separates the two
- World maps through the search box: "World" (without Antarctica), "World with Antarctica", "World, main landmasses" (no small islands, 51 outlines), "World with countries", and Mercator versions of the last three kinds

**Shapes**
- Filled and outline versions of Rectangle, Circle, Ellipse

**Text & Images**
- Add and double-click-edit text
- Upload PNG/JPG images
- Import existing SVG design files

**Canvas Controls**
- Undo / Redo
- Zoom in/out (buttons or Ctrl + scroll wheel)
- Rotate, resize, reorder, duplicate, delete objects
- Object property panel (fill, stroke, opacity, font, size, rotation)

**Export**
- Download as SVG — all text, including coin labels and text inside groups, is converted to vector paths so the file is font-independent; images are embedded as plain positioned PNGs with their edits baked in, and wood textures become flat colours, so the file opens correctly in CorelDRAW
- Request a Quote — submits the design and customer details by email

## Squarespace Setup

Paste the full contents of `editor.js` into the **Page Header Code Injection** field of your Squarespace page:

1. In Squarespace, open the page where you want the tool to appear.
2. Click **Page Settings → Advanced → Page Header Code Injection**.
3. Paste the entire contents of `editor.js` into the text box.
4. Save and publish.

The tool is self-contained — all styles, scripts, and HTML are in a single file. No additional files or dependencies need to be uploaded.

To deploy the **guided builder**, paste the full contents of `builder.js` into the Page Header Code Injection field of a *separate* Squarespace page, the same way. It is also fully self-contained.

## Tech Stack

### JavaScript Libraries (loaded from CDN)

| Library | Version | Source | Purpose |
|---|---|---|---|
| [Fabric.js](http://fabricjs.com/) | 5.3.0 | cdnjs | Canvas rendering, object selection, manipulation |
| [Bootstrap](https://getbootstrap.com/) | 5.3.0 | jsDelivr | UI components — buttons, modals, layout |
| [Font Awesome](https://fontawesome.com/) | 6.4.0 | cdnjs | Icons |
| [opentype.js](https://opentype.js/) | 1.3.4 | jsDelivr | Converts text to vector paths on SVG export |

### Fonts

Loaded from **Google Fonts** (display in UI) and **jsDelivr / Fontsource** (WOFF files fetched at export time so text is embedded as paths in the SVG):

- Sans serif: Roboto, Open Sans, PT Sans, Nunito, Varela Round, Josefin Sans, Poppins, Inconsolata
- Serif: Lora, EB Garamond, Cormorant Garamond, Marcellus, Prata, Cinzel
- Cursive and handwriting: Allura, Parisienne, Euphoria Script, Niconne, Sacramento, Satisfy, Courgette, Yellowtail, Patrick Hand
- Display: Anton, Bebas Neue, Yeseva One, Poiret One

Roboto and Josefin Sans are also fetched in their bold (700) cut, because coin labels and template captions are drawn bold.

### Quote Request / Email

Quote submissions are handled by **[FormSubmit.co](https://formsubmit.co/)** — a free, no-backend email service. When a user clicks *Request a Quote*, the form data is posted via `fetch()` with up to three attachments: a JPG preview picture of the design (the same one the *Download preview image* button saves), the SVG, and in the builder the editable project file. It goes to:

```
https://formsubmit.co/hillspringcrafts@gmail.com
```

FormSubmit forwards the submission as an email to that address. No server, no API key, and no account login required — it activates automatically on first submission.

If FormSubmit fails (outage, CORS error, timeout), the tool resends the same request to a small **Google Apps Script** web app running in the shop's Gmail account, which e-mails it with the design files attached and `[backup]` in the subject. The script is in `apps-script/quote-backup/Code.gs`; the setup steps are in `docs/quote-backup-setup.md`.

### Hosting

The tool is a single self-contained HTML file (`editor.js`) injected into a **Squarespace** page via the Page Header Code Injection field. All dependencies are loaded from external CDNs at runtime — nothing needs to be hosted separately.
