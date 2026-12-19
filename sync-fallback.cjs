/* Run after editing links.js to synchronize static no-JavaScript fallbacks. */
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "links.js"), "utf8"), context);
const config = context.window.SOCIAL_LINKS;
const escapeHtml = (value) => value.replace(/[&<>"']/g, (c) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[c]));
function profile(value, hosts) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password ||
        (hosts && !hosts.some((host) => url.hostname === host || url.hostname.endsWith("." + host)))) return "";
    return url.href;
  } catch (error) { return ""; }
}
function number(value) {
  const text = String(value || "").trim().replace(/[\s().-]/g, "");
  return /^\+?[1-9]\d{7,14}$/.test(text) ? "+" + text.replace(/^\+/, "") : "";
}
const phone = number(config.phone), whatsapp = number(config.whatsapp);
const email = String(config.email || "").trim();
const rows = [
  ["LinkedIn", profile(config.linkedin, ["linkedin.com"])],
  ["GitHub", profile(config.github, ["github.com"])],
  ["Call", phone ? "tel:" + phone : ""],
  ["WhatsApp", whatsapp ? "https://wa.me/" + whatsapp.slice(1) : profile(config.whatsapp, ["wa.me", "whatsapp.com"])],
  ["Email", /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email) ? "mailto:" + email : ""],
  ["Instagram", profile(config.instagram, ["instagram.com"])],
  ["Snapchat", profile(config.snapchat, ["snapchat.com"])],
  ["Spotify", profile(config.spotify, ["open.spotify.com", "spotify.link"])],
  ["X / Twitter", profile(config.x, ["x.com", "twitter.com"])]
];
const links = rows.filter(([, url]) => url).map(([name, url]) => {
  return '            <a class="fallback-link" href="' + escapeHtml(url) +
    '"' + (url.startsWith("https:") ? ' target="_blank" rel="noopener noreferrer"' : '') +
    '>' + escapeHtml(name) + '</a>';
});
const file = path.join(__dirname, "index.html");
const html = fs.readFileSync(file, "utf8");
if (!/<div class="fallback-links" id="fallback-links">[\s\S]*?<\/div>/.test(html)) {
  throw new Error("Static fallback container missing.");
}
fs.writeFileSync(file, html.replace(
  /<div class="fallback-links" id="fallback-links">[\s\S]*?<\/div>/,
  '<div class="fallback-links" id="fallback-links">\n' +
  links.join("\n") + '\n          </div>'
));
console.log("Synchronized " + links.length + " fallback links.");
// Keep the downloadable contact card aligned with the currently published details.
const vcard = ["BEGIN:VCARD", "VERSION:3.0", "N:;Rahul C V;;;", "FN:Rahul C V"];
if (phone) vcard.push("TEL;TYPE=CELL:" + phone);
if (/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)) vcard.push("EMAIL;TYPE=INTERNET:" + email);
if (profile(config.siteUrl)) vcard.push("URL:" + profile(config.siteUrl));
vcard.push("END:VCARD", "");
fs.writeFileSync(path.join(__dirname, "rahul-c-v.vcf"), vcard.join("\r\n"));
console.log("Synchronized downloadable contact card.");
