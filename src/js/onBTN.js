// ======================================================
// 🔗 SETTINGS PANEL + MULTI BOX ACTIVE
// ======================================================

(() => {
  console.log("✅ JS LOADED");
  const body = document.getElementById("body");

  // -------------------------------
  // 1️⃣ TOGGLE SETTINGS PANEL
  // -------------------------------
  const btn = document.getElementById("tittle-settings");
  const panel = document.getElementById("page-settings");

  if (!btn || !panel) {
    console.error("❌ ELEMENT SETTINGS TIDAK DITEMUKAN");
  } else {
    console.log("✅ Settings button connected");

    btn.addEventListener("click", () => {
      panel.classList.toggle("active");
      btn.classList.toggle("active");
    });
  }

  // -------------------------------
  // 1️⃣ TOGGLE ASIDE PANEL
  // -------------------------------
  const closeAside = document.getElementById("close-aside");
  const btnAside = document.getElementById("btn-aside");
  const panelAside = document.getElementById("page-aside");

  if (!btn || !panel) {
    console.error("❌ ELEMENT ASIDE TIDAK DITEMUKAN");
  } else {
    console.log("✅ Aside button connected");

    btnAside.addEventListener("click", () => {
      panelAside.classList.toggle("active");
      btnAside.classList.toggle("active");
      body.style.overflow = "hidden";
      closeAside.style.display = "flex";
    });

    closeAside.addEventListener("click", () => {
      panelAside.classList.remove("active");
      btnAside.classList.remove("active");
      body.style.overflow = "auto";
      closeAside.style.display = "none";
    })
  }

  // -------------------------------
  // 2️⃣ MULTI ACTIVE BOX SETTINGS
  // -------------------------------
  const boxes = document.querySelectorAll(".box-settings");

  if (!boxes.length) {
    console.warn("⚠️ box-settings tidak ditemukan");
    return;
  }

  boxes.forEach((box, index) => {
    box.addEventListener("click", () => {
      box.classList.toggle("active");
      console.log(`🟢 Box ${index + 1} toggled`);
    });
  });

})();
