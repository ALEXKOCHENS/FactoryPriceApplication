(function () {
  const STYLE_ID = "theme-switcher-styles";
  const TOGGLE_SELECTOR = ".theme-toggle.theme-switch-ready";

  document.addEventListener("DOMContentLoaded", () => {
    const toggles = document.querySelectorAll(TOGGLE_SELECTOR);
    if (!toggles.length) return;

    injectStyles();

    toggles.forEach((toggle) => {
      const checkbox = toggle.querySelector(
        '.theme-switch input[type="checkbox"]'
      );
      if (!checkbox) return;

      const icon = toggle.querySelector(".theme-toggle__icon");
      if (icon) {
        icon.remove();
      }

      const targetClass = toggle.dataset.themeClass || "light-theme";
      let isSyncing = false;

      const syncState = () => {
        isSyncing = true;
        const isActive = document.body.classList.contains(targetClass);
        checkbox.checked = isActive;
        toggle.setAttribute("aria-checked", isActive ? "true" : "false");
        isSyncing = false;
      };

      syncState();

      const observer = new MutationObserver(syncState);
      observer.observe(document.body, {
        attributes: true,
        attributeFilter: ["class"],
      });

      checkbox.addEventListener("change", (event) => {
        if (isSyncing) return;
        event.stopPropagation();
        toggle.dispatchEvent(new Event("click", { bubbles: true }));
      });

      toggle.addEventListener("keydown", (event) => {
        if (event.key === " " || event.key === "Enter") {
          event.preventDefault();
          toggle.click();
        }
      });
    });
  });

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;

    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
.theme-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0;
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

.theme-toggle__icon {
  display: none !important;
}

.theme-switch {
  position: relative;
  display: inline-block;
  width: 50px;
  height: 24px;
}

.theme-switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.theme-switch .slider {
  position: absolute;
  inset: 0;
  border-radius: 999px;
  cursor: pointer;
  background-color: var(--text-secondary, #b5b5b5);
  transition: 0.3s ease;
}

.theme-switch .slider::before {
  content: "";
  position: absolute;
  width: 18px;
  height: 18px;
  left: 3px;
  bottom: 3px;
  border-radius: 50%;
  background-color: #ffffff;
  transition: 0.3s ease;
}

.theme-switch input:checked + .slider {
  background-color: var(--accent-color, #ffd700);
}

.theme-switch input:checked + .slider::before {
  transform: translateX(26px);
}
`;

    document.head.appendChild(style);
  }
})();

