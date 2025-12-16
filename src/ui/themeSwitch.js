export function setupThemeSwitchUI(store) {
  document.getElementById("theme-toggle").addEventListener("click", () => {
    store.dispatch({ type: "TOGGLE_THEME" });
  });
}
