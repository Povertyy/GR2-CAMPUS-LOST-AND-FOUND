// One-time login for Campus Lost and Found.
// The Student ID is kept in sessionStorage, so it is forgotten when the tab closes
// (safer on shared campus computers) or when the user presses the X button.
(function () {
  var KEY = "campusStudentId";

  var api = {
    get: function () {
      try { return sessionStorage.getItem(KEY) || ""; } catch (e) { return ""; }
    },
    set: function (id) {
      try { sessionStorage.setItem(KEY, id); } catch (e) {}
    },
    clear: function () {
      try { sessionStorage.removeItem(KEY); sessionStorage.removeItem("pendingFoundItem"); } catch (e) {}
    }
  };
  window.CampusSession = api;

  var isHome = document.documentElement.hasAttribute("data-home");

  // Not logged in? Send them to the homepage to enter their ID first.
  if (!isHome && !api.get()) {
    window.location.replace("homepage.html");
    return;
  }

  // Show "ID: xxxxx  ✕" in the blue top bar, next to ABOUT US.
  if (!isHome) {
    document.addEventListener("DOMContentLoaded", function () {
      var about = document.querySelector('a[href="about.html"]');
      if (!about || !about.parentNode) { return; }

      var badge = document.createElement("span");
      badge.style.cssText = "color:#fff;font:bold 12px Arial,Helvetica,sans-serif;margin-right:16px;white-space:nowrap;";

      var label = document.createElement("span");
      label.textContent = "ID: " + api.get();

      var x = document.createElement("button");
      x.type = "button";
      x.textContent = "\u2715";
      x.title = "Remove ID / log out";
      x.setAttribute("aria-label", "Remove Student ID");
      x.style.cssText = "background:#fff;color:#0000ff;border:none;border-radius:50%;width:18px;height:18px;line-height:16px;padding:0;margin-left:6px;font-size:11px;font-weight:bold;cursor:pointer;";
      x.onclick = function () {
        api.clear();
        window.location.href = "homepage.html";
      };

      badge.appendChild(label);
      badge.appendChild(x);
      about.parentNode.insertBefore(badge, about);
    });
  }
})();
