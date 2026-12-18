/* ==========================================================================
   Lumen Atelier — one small script.
   Everything here is polish: the site is fully readable and navigable with
   JavaScript disabled. No libraries, no build step.
   ========================================================================== */
(function () {
  "use strict";

  /* 1. Scroll reveal ------------------------------------------------------ */
  /* Nothing is hidden in the HTML: the class is added here, and only to
     blocks that are still below the fold. A reader with JavaScript off, or
     with a slow connection, always sees the content. */
  var revealables = document.querySelectorAll(".head, .card, .plate, .steps > li, .ladder__row, .quote");
  var armed = [];

  function showAll() {
    armed.forEach(function (el) { el.classList.add("is-in"); });
  }

  if ("IntersectionObserver" in window && revealables.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
    );

    Array.prototype.forEach.call(revealables, function (el) {
      /* Anything already on screen stays exactly as it is. */
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
      el.classList.add("reveal");
      armed.push(el);
      io.observe(el);
    });

    /* Safety net: if anything goes wrong, nothing stays invisible. */
    window.setTimeout(showAll, 3000);
  }

  /* 2. Lightbox for the gallery plates ----------------------------------- */
  var dialog = document.querySelector("[data-lightbox]");
  var triggers = document.querySelectorAll("[data-plate]");

  if (dialog && typeof dialog.showModal === "function" && triggers.length) {
    var slot = dialog.querySelector("[data-lightbox-slot]");
    var caption = dialog.querySelector("[data-lightbox-caption]");
    var closeBtn = dialog.querySelector(".lightbox__close");
    var lastFocus = null;

    Array.prototype.forEach.call(triggers, function (trigger) {
      trigger.addEventListener("click", function () {
        var art = trigger.querySelector(".plate__art");
        var cap = trigger.querySelector(".plate__cap");
        lastFocus = trigger;
        slot.innerHTML = "";
        if (art) slot.appendChild(art.cloneNode(true));
        caption.textContent = cap ? cap.textContent : "";
        dialog.showModal();
      });
    });

    function close() {
      dialog.close();
      if (lastFocus) lastFocus.focus();
    }

    if (closeBtn) closeBtn.addEventListener("click", close);
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) close();
    });
  }

  /* 3. Copy the e-mail address ------------------------------------------- */
  var copyBtn = document.querySelector("[data-copy]");
  if (copyBtn && navigator.clipboard) {
    copyBtn.addEventListener("click", function () {
      var value = copyBtn.getAttribute("data-copy");
      navigator.clipboard.writeText(value).then(function () {
        var label = copyBtn.textContent;
        copyBtn.textContent = copyBtn.getAttribute("data-copied") || "OK";
        window.setTimeout(function () { copyBtn.textContent = label; }, 1600);
      });
    });
  }

  /* 4. Remember the chosen language -------------------------------------- */
  /* The switch is a plain link, so it works without this. This only makes the
     next visit land on the language the reader actually picked. */
  Array.prototype.forEach.call(document.querySelectorAll("[data-lang-pick]"), function (link) {
    link.addEventListener("click", function () {
      try {
        window.localStorage.setItem("lumen-lang", link.getAttribute("data-lang-pick"));
      } catch (e) { /* private mode: ignore */ }
    });
  });
})();
