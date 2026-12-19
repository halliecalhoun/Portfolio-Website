(function () {
  var toggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("site-nav");

  if (toggle && nav) {
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        toggle.checked = false;
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") toggle.checked = false;
    });
  }

  document.querySelectorAll("[data-device-stage]").forEach(function (stage) {
    var scroller = stage.querySelector(".device-scroll");
    var buttons = Array.prototype.slice.call(stage.querySelectorAll(".device"));
    var caption = stage.querySelector(".device-caption");

    function select(index, shouldScroll) {
      buttons.forEach(function (button, i) {
        var on = i === index;
        button.classList.toggle("is-selected", on);
        button.setAttribute("aria-pressed", on ? "true" : "false");
      });

      var chosen = buttons[index];
      if (caption && chosen) {
        caption.textContent = chosen.getAttribute("data-caption") || "";
      }

      if (!shouldScroll || !scroller || !chosen) return;

      var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      var left = chosen.offsetLeft - (scroller.clientWidth - chosen.clientWidth) / 2;
      scroller.scrollTo({ left: left, behavior: reduce ? "auto" : "smooth" });
    }

    buttons.forEach(function (button, i) {
      button.addEventListener("click", function () {
        select(i, true);
      });

      button.addEventListener("keydown", function (event) {
        var next = null;
        if (event.key === "ArrowRight") next = (i + 1) % buttons.length;
        if (event.key === "ArrowLeft") next = (i - 1 + buttons.length) % buttons.length;
        if (next === null) return;
        event.preventDefault();
        select(next, true);
        buttons[next].focus();
      });
    });
  });
})();
