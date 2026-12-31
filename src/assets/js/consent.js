// Cookie consent is handled by Cookiebot (loaded in base.njk). Links marked [data-consent-open]
// reopen its dialog; without JS or Cookiebot they fall back to the cookie policy page.
export default function initConsent() {
  document.addEventListener("click", (event) => {
    const link = event.target.closest("[data-consent-open]");
    if (!link || !window.Cookiebot) return;
    event.preventDefault();
    window.Cookiebot.renew();
  });
}
