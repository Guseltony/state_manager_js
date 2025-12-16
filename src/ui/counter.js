export function setupCounterUI(store) {
  document.getElementById("increment").addEventListener("click", () => {
    store.dispatch({ type: "INCREMENT" });
  });
  document.getElementById("decrement").addEventListener("click", () => {
    store.dispatch({ type: "DECREMENT" });
  });
}
