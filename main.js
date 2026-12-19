(function () {
  "use strict";

  const config = window.SOCIAL_LINKS || {};
  const preview = new URLSearchParams(window.location.search).get("preview") === "1";
  const $ = (selector) => document.querySelector(selector);
  const hostMatches = (host, domains) =>
    !domains || domains.some((domain) => host === domain || host.endsWith("." + domain));

  // Profiles are deliberately HTTPS-only; unsupported or empty values stay hidden.
  function httpsUrl(value, domains) {
    if (typeof value !== "string" || !value.trim()) return "";
    try {
      const url = new URL(value.trim());
      if (url.protocol !== "https:" || url.username || url.password ||
          !hostMatches(url.hostname.toLowerCase(), domains)) return "";
      return url.href;
    } catch (error) {
      return "";
    }
  }

  function internationalNumber(value) {
    if (typeof value !== "string") return "";
    const clean = value.trim().replace(/[\s().-]/g, "");
    return /^\+?[1-9]\d{7,14}$/.test(clean) ? "+" + clean.replace(/^\+/, "") : "";
  }

  function emailAddress(value) {
    if (typeof value !== "string") return "";
    const clean = value.trim();
    return /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(clean) ? clean : "";
  }

  const phone = internationalNumber(config.phone);
  const whatsappNumber = internationalNumber(config.whatsapp);
  const email = emailAddress(config.email);
  const links = {
    github: httpsUrl(config.github, ["github.com"]),
    linkedin: httpsUrl(config.linkedin, ["linkedin.com"]),
    phone: phone ? "tel:" + phone : "",
    whatsapp: whatsappNumber ? "https://wa.me/" + whatsappNumber.slice(1) :
      httpsUrl(config.whatsapp, ["wa.me", "whatsapp.com"]),
    instagram: httpsUrl(config.instagram, ["instagram.com"]),
    snapchat: httpsUrl(config.snapchat, ["snapchat.com"]),
    spotify: httpsUrl(config.spotify, ["open.spotify.com", "spotify.link"]),
    x: httpsUrl(config.x, ["x.com", "twitter.com"]),
    email: email ? "mailto:" + email : ""
  };

  function showLink(element, key) {
    const url = links[key];
    if (!url && !preview) return false;
    element.hidden = false;
    if (!url) {
      element.setAttribute("aria-disabled", "true");
      element.classList.add("unconfigured");
      return true;
    }

    element.href = url;
    if (/^https:/.test(url)) {
      element.target = "_blank";
      element.rel = "noopener noreferrer";
    }
    return true;
  }

  const present = {};
  document.querySelectorAll("[data-link]").forEach((element) => {
    present[element.dataset.link] = showLink(element, element.dataset.link);
  });
  ["github", "instagram", "snapchat", "x"].forEach((key) => {
    const card = document.querySelector(`.social-card[data-link="${key}"]`);
    if (!card || !links[key]) return;
    const path = new URL(links[key]).pathname.split("/").filter(Boolean);
    const handle = key === "snapchat" ? path[1] : path[0];
    if (handle) card.querySelector(".contact-detail").textContent = "@" + handle;
  });
  if (present.phone || present.whatsapp) {
    $("#phone-card").hidden = false;
    $("#phone-label").textContent =
      present.phone && present.whatsapp ? "Phone & WhatsApp" :
      present.whatsapp ? "WhatsApp" : "Phone";
    const detail = $("#phone-detail");
    if (phone && present.phone) {
      detail.textContent = phone.startsWith("+91") && phone.length === 13 ?
        phone.slice(0, 3) + " " + phone.slice(3, 8) + " " + phone.slice(8) : phone;
      detail.hidden = false;
    }
  }

  if (present.email) $("#email-detail").textContent = email || "Not configured";
  $("#contact-section").hidden = !present.phone && !present.whatsapp && !present.email;
  $("#social-section").hidden =
    !["linkedin", "github", "instagram", "snapchat", "spotify", "x"].some((key) => present[key]);
  $("#preview-notice").hidden = !preview;

  const shareButton = $("#share-button");
  const shareStatus = $("#share-status");
  const shareFallback = $("#share-fallback");
  const shareUrl = $("#share-url");
  const canonical = httpsUrl(config.siteUrl) || window.location.href.split("?")[0].split("#")[0];

  shareButton.addEventListener("click", async () => {
    shareFallback.hidden = true;
    shareStatus.textContent = "";
    if (navigator.share) {
      try {
        await navigator.share({ title: "Rahul C V", url: canonical });
        return;
      } catch (error) {
        if (error && error.name === "AbortError") return;
      }
    }
    try {
      if (!navigator.clipboard) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(canonical);
      shareStatus.textContent = "Link copied.";
    } catch (error) {
      shareUrl.value = canonical;
      shareFallback.hidden = false;
      shareUrl.focus();
      shareUrl.select();
      shareStatus.textContent = "Copy the address to share this page.";
    }
  });
})();
