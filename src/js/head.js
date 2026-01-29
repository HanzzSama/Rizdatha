(function () {
  const head = document.head;

  // ---------- META ----------
  const meta = [
    { charset: "UTF-8" },
    { name: "viewport", content: "width=device-width, initial-scale=1.0" },
    { name: "description", content: "RIZDATHA Web Application" }
  ];

  meta.forEach(m => {
    const tag = document.createElement("meta");
    Object.keys(m).forEach(key => tag.setAttribute(key, m[key]));
    head.appendChild(tag);
  });

  // ---------- TITLE ----------
  document.title = "RIZDATHA";

})();
