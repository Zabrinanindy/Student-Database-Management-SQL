/* Student Management System - small UI helpers (no dependencies) */
(function () {
  "use strict";

  // Mobile sidebar toggle
  var body = document.body;
  var toggle = document.querySelector("[data-nav-toggle]");
  var scrim = document.querySelector(".scrim");
  function setNav(open) {
    body.classList.toggle("nav-open", open);
    if (toggle) toggle.setAttribute("aria-expanded", open ? "true" : "false");
  }
  if (toggle) toggle.addEventListener("click", function () { setNav(!body.classList.contains("nav-open")); });
  if (scrim) scrim.addEventListener("click", function () { setNav(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setNav(false); });

  // Dismissible alerts
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-dismiss-alert]");
    if (!btn) return;
    var alert = btn.closest(".alert");
    if (alert) alert.remove();
  });

  // Live filter for tables: <input data-filter-table="#tableId" data-filter-count="#countId">
  document.querySelectorAll("[data-filter-table]").forEach(function (input) {
    var table = document.querySelector(input.getAttribute("data-filter-table"));
    if (!table) return;
    var counter = document.querySelector(input.getAttribute("data-filter-count") || "");
    var noun = input.getAttribute("data-filter-noun") || "rows";
    var rows = Array.prototype.slice.call(table.querySelectorAll("tbody tr[data-row]"));
    var empty = document.querySelector(input.getAttribute("data-filter-empty") || "");

    function apply() {
      var q = input.value.trim().toLowerCase();
      var shown = 0;
      rows.forEach(function (row) {
        var match = !q || row.textContent.toLowerCase().indexOf(q) !== -1;
        row.hidden = !match;
        if (match) shown++;
      });
      if (counter) counter.textContent = shown + " of " + rows.length + " " + noun;
      if (empty) empty.hidden = shown !== 0;
      table.hidden = shown === 0;
    }
    input.addEventListener("input", apply);
  });
})();
