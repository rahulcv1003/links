# Rahul C V — Social links

A standalone, responsive personal link page for Rahul C V. It uses static HTML, CSS and a tiny vanilla JavaScript renderer, with no trackers, frameworks, APIs, external fonts or CDN dependencies.

**Live URL:** https://rahulcv1003.github.io/links/

## Edit the page

Edit [links.js](links.js). It contains GitHub and the other social-profile URLs, email and independently configurable phone/WhatsApp numbers. Account handles are derived from their profile URLs. After making changes, run the following command in the repository root to regenerate the accessible no-JavaScript fallback and downloadable vCard:

node sync-fallback.cjs


- Social profiles must have HTTPS URLs on the relevant service's domain.
- Call and WhatsApp use international-format phone numbers (e.g. with the country code and a leading plus sign); WhatsApp can also use an approved HTTPS WhatsApp link.
- Empty or invalid values are automatically hidden rather than appearing as dead links.
- The phone number is public if published in this open repository. Remove it and the WhatsApp number from the config, and rerun the synchronization script to remove those actions from the current page and its fallback HTML. Old public commits may retain previously published details.
- All profile actions use safe external navigation; phone and email use the device's normal call and mail handlers.
- The page's Share button opens native sharing where supported, otherwise copies the link; it shows a selectable address when clipboard access is restricted.
- Save contact provides a standards-based vCard with the same published phone, email and website. Saving/importing it into an address book depends on the visitor's device and contact app.
- The desktop QR code encodes the canonical public URL. Regenerate share-qr.svg if the site URL changes.

Open index.html in a browser to preview without a build step. Append `?preview=1` to show unconfigured slots as disabled examples (no example accounts are created).

## Hosting

Deploy the main branch root using GitHub Pages. No build artifacts or node modules are necessary.

## Testing

Open the public page and test the touch and keyboard experience. Verify the Call, WhatsApp and Email handlers on a device where the relevant apps are installed. If editing configuration, check that every visible public link points to the intended profile. Empty or invalid config entries must not appear as clickable actions.

## Design

The interface uses actual platform logo artwork sourced from [Simple Icons](https://github.com/simple-icons/simple-icons) (GitHub, Instagram, Snapchat, Spotify, X, WhatsApp), [Devicon](https://github.com/devicons/devicon) (LinkedIn), and [SVG Logos](https://github.com/gilbarbara/logos) (Gmail). Logos are embedded locally; they retain their respective brand recognition and are not an endorsement. Trademarks belong to their owners. The static QR matrix was generated using [QR Code Generator for JavaScript](https://github.com/kazuhikoarase/qrcode-generator) under MIT; no generator code or request to a QR service is required at runtime.
