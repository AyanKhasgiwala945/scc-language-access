/* AI-assisted starting-point controller. Record assistance in the project log. */
(function () {
  "use strict";
  const form = document.getElementById("journey-form");
  const input = document.getElementById("journey-origin");
  const status = document.getElementById("journey-status");
  const clear = document.getElementById("journey-clear");
  if (!form || !input || !status || !clear) return;

  let activeOrigin = "";
  let errorKey = "";
  function t(text) { return window.AppI18n ? AppI18n.t(text) : text; }
  function mapReady() {
    return window.ResourceMap && typeof ResourceMap.setOrigin === "function";
  }
  function refresh() {
    status.replaceChildren();
    if (errorKey) {
      status.textContent = t(errorKey);
    } else if (activeOrigin) {
      status.append(document.createTextNode(t("Starting point for directions:") + " "));
      const value = document.createElement("bdi");
      value.dir = "auto";
      value.textContent = activeOrigin;
      status.append(value);
    } else {
      status.textContent = t("No starting point set. Choose or confirm it in Google Maps.");
    }
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const next = input.value.trim();
    if (next.length > 160) {
      errorKey = "Use 160 characters or fewer for the starting point.";
      input.setAttribute("aria-invalid", "true");
      refresh();
      input.focus();
      return;
    }
    if (!mapReady()) {
      errorKey = "Directions are unavailable. Please check the map files.";
      refresh();
      return;
    }
    activeOrigin = next;
    errorKey = "";
    input.value = next;
    input.setAttribute("aria-invalid", "false");
    ResourceMap.setOrigin(activeOrigin);
    refresh();
  });

  clear.addEventListener("click", function () {
    activeOrigin = "";
    errorKey = "";
    input.value = "";
    input.setAttribute("aria-invalid", "false");
    if (mapReady()) ResourceMap.setOrigin("");
    refresh();
    input.focus();
  });

  window.ResourceJourney = Object.freeze({ refresh });
  refresh();
})();
