/* Click-to-zoom lightbox for guide screenshots (assets/guides/*.html). */
(function () {
  "use strict";

  var overlay = null;

  function closeLightbox() {
    if (!overlay) return;
    overlay.remove();
    overlay = null;
    document.body.classList.remove("guide-lightbox-open");
  }

  function openLightbox(source) {
    closeLightbox();
    overlay = document.createElement("div");
    overlay.className = "guide-lightbox";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");

    var big = document.createElement("img");
    big.src = source.src;
    big.alt = source.alt || "";
    overlay.appendChild(big);

    overlay.addEventListener("click", closeLightbox);
    document.body.appendChild(overlay);
    document.body.classList.add("guide-lightbox-open");
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeLightbox();
  });

  document.querySelectorAll(".guide-img").forEach(function (img) {
    img.addEventListener("click", function () {
      openLightbox(img);
    });
  });
})();
