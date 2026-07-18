import { todos, add, toggle, remove } from "./storage.js";

const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const emptyState = document.getElementById("empty-state");
const filterButtons = document.querySelectorAll(".filter-btn");
const countActive = document.getElementById("count-active");
const countDone = document.getElementById("count-done");
const quoteEl = document.getElementById("quote");
const themeToggle = document.getElementById("theme-toggle");

const DEFAULT_QUOTE = "오늘도 할 일을 하나씩 완료해봐요.";

let filter = "all";

function getVisibleTodos() {
	if (filter === "active") return todos.filter((todo) => !todo.done);
	if (filter === "completed") return todos.filter((todo) => todo.done);
	return todos;
}

function createTodoItem(todo) {
	const li = document.createElement("li");
	li.className = "todo-item";
	li.dataset.id = todo.id;
	if (todo.done) li.classList.add("done");

	li.innerHTML = `
		<input type="checkbox" class="todo-checkbox" ${todo.done ? "checked" : ""}>
		<span class="todo-text"></span>
		<button type="button" class="todo-delete" aria-label="삭제">✕</button>
	`;
	li.querySelector(".todo-text").textContent = todo.text;
	return li;
}

function render() {
	const visible = getVisibleTodos();

	list.replaceChildren(...visible.map(createTodoItem));
	emptyState.hidden = todos.length > 0;
	list.hidden = todos.length === 0;

	const activeCount = todos.filter((todo) => !todo.done).length;
	const doneCount = todos.length - activeCount;
	countActive.textContent = `${activeCount}개 남음`;
	countDone.textContent = `${doneCount}개 완료`;

	filterButtons.forEach((btn) => {
		btn.classList.toggle("active", btn.dataset.filter === filter);
	});
}

form.addEventListener("submit", (e) => {
	e.preventDefault();
	if (!input.value.trim()) return;
	add(input.value);
	input.value = "";
	render();
});

list.addEventListener("click", (e) => {
	const item = e.target.closest(".todo-item");
	if (!item) return;
	const id = Number(item.dataset.id);

	if (e.target.closest(".todo-checkbox")) {
		toggle(id);
		render();
	} else if (e.target.closest(".todo-delete")) {
		remove(id);
		render();
	}
});

filterButtons.forEach((btn) => {
	btn.addEventListener("click", () => {
		filter = btn.dataset.filter;
		render();
	});
});

themeToggle.addEventListener("click", () => {
	document.body.classList.toggle("dark");
	themeToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

async function loadQuote() {
	try {
		const response = await fetch("data/quotes.json");
		if (!response.ok) throw new Error("네트워크 응답이 올바르지 않습니다.");
		const quotes = await response.json();
		const random = quotes[Math.floor(Math.random() * quotes.length)];
		quoteEl.textContent = random;
	} catch (error) {
		console.error("오늘의 한마디를 불러오지 못했습니다.", error);
		quoteEl.textContent = DEFAULT_QUOTE;
	}
}

render();
loadQuote();
