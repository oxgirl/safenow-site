(function () {
  var menu = document.querySelector(".nav-menu");
  if (!menu) return;
  var summary = menu.querySelector("summary");
  if (!summary) return;

  function sync() {
    summary.setAttribute("aria-expanded", menu.open ? "true" : "false");
  }

  function close(returnFocus) {
    if (!menu.open) return;
    menu.open = false;
    sync();
    if (returnFocus) summary.focus();
  }

  menu.addEventListener("toggle", sync);
  sync();

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.open) {
      e.preventDefault();
      close(true);
    }
  });

  window.addEventListener("resize", function () {
    if (window.matchMedia("(min-width: 880px)").matches) close(false);
  });
})();
