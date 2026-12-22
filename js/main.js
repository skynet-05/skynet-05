(function () {
  var storageKey = "notonline-theme"

  function getPreferredTheme() {
    var stored = localStorage.getItem(storageKey)
    if (stored === "light" || stored === "dark") {
      return stored
    }
    return "dark"
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme)
    var btn = document.getElementById("theme-toggle")
    if (btn) {
      btn.textContent = theme === "dark" ? "Light mode" : "Dark mode"
      btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false")
    }
  }

  function initTheme() {
    applyTheme(getPreferredTheme())
    var btn = document.getElementById("theme-toggle")
    if (!btn) return
    btn.addEventListener("click", function () {
      var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark"
      localStorage.setItem(storageKey, next)
      applyTheme(next)
    })
  }

  document.addEventListener("DOMContentLoaded", initTheme)
})()