# Rahul C V — Social links

A standalone, responsive personal link page for Rahul C V. It uses static HTML, CSS and a tiny vanilla JavaScript renderer, with no trackers, frameworks, APIs, external fonts or CDN dependencies.

**Live URL:** https://rahulcv1003.github.io/links/

## Edit the page

Edit [links.js](links.js). It contains GitHub and the other social-profile URLs, email and independently configurable phone/WhatsApp numbers. After making changes, run the following command in the repository root to regenerate the accessible no-JavaScript fallback in index.html:

node sync-fallback.cjs


- Social profiles must have HTTPS URLs on the relevant service's domain.
- Call and WhatsApp use international-format phone numbers (e.g. with the country code and a leading plus sign); WhatsApp can also use an approved HTTPS WhatsApp link.
- Empty or invalid values are automatically hidden rather than appearing as dead links.
- The phone number is public if published in this open repository. Remove it and the WhatsApp number from the config, and rerun the synchronization script to remove those actions from the current page and its fallback HTML. Old public commits may retain previously published details.
- All profile actions use safe external navigation; phone and email use the device's normal call and mail handlers.
- The page's Share button opens native sharing where supported, otherwise copies the link; it shows a selectable address when clipboard access is restricted.

Open index.html in a browser to preview without a build step. Append `?preview=1` to show unconfigured slots as disabled examples (no example accounts are created).

## Hosting

Deploy the main branch root using GitHub Pages. No build artifacts or node modules are necessary.

## Testing

Open the public page and test the touch and keyboard experience. Verify the Call, WhatsApp and Email handlers on a device where the relevant apps are installed. If editing configuration, check that every visible public link points to the intended profile. Empty or invalid config entries must not appear as clickable actions.

## Design

The platform names are plain text; small self-contained pictographic/typographic marks aid recognition. No affiliation, endorsement or official brand assets are implied.
