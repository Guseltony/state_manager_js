export function renderCounter(counter, container) {
  container.innerText = counter;
}

export function renderTodos(todos, container) {
  container.innerHTML = "";
  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.innerText = todo;
    container.appendChild(li);
  });
}

export function renderTheme(darkMode) {
  document.body.style.backgroundColor = darkMode ? "#222" : "#fff";
  document.body.style.color = darkMode ? "#fff" : "#000";
}
