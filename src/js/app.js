// ======================================================
// 🚀 APP CONTROLLER (GLOBAL)
// ======================================================

// ------------------------------------------------------
// 0️⃣ INIT LOADING STATE
// ------------------------------------------------------
document.documentElement.classList.add("loading");
const MIN_LOAD_TIME = 1500;

// ------------------------------------------------------
// 1️⃣ PAGE DETECTION
// ------------------------------------------------------
const currentPage =
  document.body.dataset.page ||
  location.pathname.split("/").pop().replace(".html", "") ||
  "default";

// ------------------------------------------------------
// 2️⃣ LOAD HEAD COMPONENT
// ------------------------------------------------------
(() => {
  const script = document.createElement("script");
  script.src = "src/js/head.js";
  script.defer = true;
  document.body.appendChild(script);
})();

// ------------------------------------------------------
// 3️⃣ ASSET CONFIG
// ------------------------------------------------------

// ICON
const icon = [
  "https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css"
];

// GLOBAL CSS
const globalCSS = [
  "src/css/global.css"
];

// PAGE CSS
const pageCSS = {
  home: ["src/css/style.css"],
  revamp: ["src/css/revamp.css"]
};

// GLOBAL JS
const globalJS = [];

// PAGE JS
const pageJS = {
  home: ["src/js/onBTN.js"]
};

// ------------------------------------------------------
// 4️⃣ LOADER UTILITIES
// ------------------------------------------------------
function loadCSS(href) {
  if (!href) return;
  if ([...document.styleSheets].some(s => s.href?.includes(href))) return;

  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = href;
  document.head.appendChild(link);
}

function loadJS(src) {
  if (!src) return;
  if ([...document.scripts].some(s => s.src?.includes(src))) return;

  const script = document.createElement("script");
  script.src = src;
  script.defer = true;
  document.body.appendChild(script);
}

// ------------------------------------------------------
// 5️⃣ EXECUTION FLOW
// ------------------------------------------------------

// ICON
icon.forEach(loadCSS);

// CSS
globalCSS.forEach(loadCSS);
(pageCSS[currentPage] || []).forEach(loadCSS);

// JS
globalJS.forEach(loadJS);
(pageJS[currentPage] || []).forEach(loadJS);

// ------------------------------------------------------
// 6️⃣ FINAL LOAD HANDLER
// ------------------------------------------------------
window.addEventListener("load", () => {
  const start = performance.now();

  const finish = () => {
    document.documentElement.classList.remove("loading");
    document.body.classList.add("loaded");
    document.getElementById("app-loader")?.remove();
    console.log(`✅ App ready → ${currentPage}`);
  };

  setTimeout(finish, Math.max(0, MIN_LOAD_TIME - (performance.now() - start)));
});
