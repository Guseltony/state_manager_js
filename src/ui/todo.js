export function setupTodoUI(store) {
  const form = document.getElementById("todo-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("todo-input");
    if (input.value.trim() !== "") {
      store.dispatch({ type: "ADD_TODO", payload: input.value.trim() });
      input.value = "";
    }
  });
}
