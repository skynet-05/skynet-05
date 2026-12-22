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

  function copyText(text, button) {
    if (!navigator.clipboard) {
      var ta = document.createElement("textarea")
      ta.value = text
      ta.setAttribute("readonly", "")
      ta.style.position = "fixed"
      ta.style.left = "-9999px"
      document.body.appendChild(ta)
      ta.select()
      try {
        document.execCommand("copy")
      } catch (e) {
        return
      }
      document.body.removeChild(ta)
    } else {
      navigator.clipboard.writeText(text).catch(function () {})
    }
    if (button) {
      button.setAttribute("data-copied", "true")
      var label = button.getAttribute("data-label") || "Copy"
      button.textContent = "Copied"
      window.setTimeout(function () {
        button.removeAttribute("data-copied")
        button.textContent = label
      }, 2000)
    }
  }

  function initCopyButtons() {
    document.querySelectorAll("[data-copy]").forEach(function (button) {
      var targetId = button.getAttribute("data-copy")
      var explicit = button.getAttribute("data-copy-text")
      button.setAttribute("data-label", button.textContent)
      button.addEventListener("click", function () {
        var text = explicit
        if (!text && targetId) {
          var el = document.getElementById(targetId)
          text = el ? el.textContent : ""
        }
        if (text) copyText(text.trim(), button)
      })
    })
  }

  document.addEventListener("DOMContentLoaded", function () {
    initTheme()
    initCopyButtons()
  })
})()