const lang = document.documentElement.lang.startsWith("zh") ? "zh" : "en";
try {
  window.localStorage.setItem("site-language", lang);
} catch {
  // Direct language links also work when browser storage is unavailable.
}
function syncSection() {
  for (const link of document.querySelectorAll(".languages a")) {
    link.hash = location.hash;
  }
}
syncSection();
window.addEventListener("hashchange", syncSection);
const toc = document.querySelector("aside details");
if (toc && window.matchMedia("(max-width: 760px)").matches) toc.open = false;
