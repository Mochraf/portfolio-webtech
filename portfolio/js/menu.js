// Esc sluit het submenu door de focus los te laten
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    document.activeElement.blur();
  }
});
