import { createStore } from "./src/store.js";
import { rootReducer, initialState } from "./src/reducer.js";
import { renderCounter, renderTodos, renderTheme } from "./src/render.js";
import { setupCounterUI } from "./src/ui/counter.js";
import { setupThemeSwitchUI } from "./src/ui/themeSwitch.js";
import { setupTodoUI } from "./src/ui/todo.js";

const store = createStore(rootReducer, initialState);

// Subscribe UI updates
store.subscribe(() => {
  const state = store.getState();
  renderCounter(state.counter, document.getElementById("counter"));
  renderTodos(state.todos, document.getElementById("todo-list"));
  renderTheme(state.darkMode);
});

// Initialize UI event handlers
setupCounterUI(store);
setupTodoUI(store);
setupThemeSwitchUI(store);
