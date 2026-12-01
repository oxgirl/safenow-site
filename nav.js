(function () {
  var DESKTOP = "(min-width: 880px)";

  function enhance(details) {
    var summary = details.querySelector("summary");
    if (!summary) return null;

    function sync() {
      summary.setAttribute("aria-expanded", details.open ? "true" : "false");
    }

    function close(returnFocus) {
      if (!details.open) return;
      details.open = false;
      sync();
      if (returnFocus) summary.focus();
    }

    details.addEventListener("toggle", sync);
    sync();
    return { details: details, summary: summary, close: close };
  }

  var menus = [];
  document.querySelectorAll("details.nav-menu, details.nav-dropdown").forEach(function (d) {
    var item = enhance(d);
    if (item) menus.push(item);
  });

  function isDesktop() {
    return window.matchMedia(DESKTOP).matches;
  }

  menus.forEach(function (menu) {
    menu.details.addEventListener("toggle", function () {
      if (!menu.details.open) return;
      menus.forEach(function (other) {
        if (other !== menu) other.close(false);
      });
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      menus.forEach(function (menu) {
        if (menu.details.open) {
          e.preventDefault();
          menu.close(true);
        }
      });
      return;
    }

    if (e.key !== "ArrowDown" && e.key !== "ArrowUp" && e.key !== "Home" && e.key !== "End") return;

    var openMenu = null;
    menus.forEach(function (menu) {
      if (menu.details.open && menu.details.contains(document.activeElement)) openMenu = menu;
    });
    if (!openMenu) return;

    var links = Array.prototype.slice.call(openMenu.details.querySelectorAll(".nav-dropdown-panel a, .nav-menu-panel a"));
    if (!links.length) return;

    var index = links.indexOf(document.activeElement);
    if (e.key === "Home") index = 0;
    else if (e.key === "End") index = links.length - 1;
    else if (e.key === "ArrowDown") index = index < 0 ? 0 : (index + 1) % links.length;
    else if (e.key === "ArrowUp") index = index < 0 ? links.length - 1 : (index - 1 + links.length) % links.length;
    else return;

    e.preventDefault();
    links[index].focus();
  });

  document.addEventListener("click", function (e) {
    menus.forEach(function (menu) {
      if (menu.details.open && !menu.details.contains(e.target)) menu.close(false);
    });
  });

  window.addEventListener("resize", function () {
    var desktop = isDesktop();
    menus.forEach(function (menu) {
      if (desktop && menu.details.classList.contains("nav-menu")) menu.close(false);
      if (!desktop && menu.details.classList.contains("nav-dropdown")) menu.close(false);
    });
  });
})();
