const STORAGE_KEY = "todo-app:todos";

export let todos = load();

function load() {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		return raw ? JSON.parse(raw) : [];
	} catch (error) {
		console.error("할 일 데이터를 불러오지 못했습니다.", error);
		return [];
	}
}

function save() {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

export function add(text) {
	const trimmed = text.trim();
	if (!trimmed) return;

	todos.push({
		id: Date.now(),
		text: trimmed,
		done: false,
	});
	save();
}

export function toggle(id) {
	todos = todos.map((todo) =>
		todo.id === id ? { ...todo, done: !todo.done } : todo
	);
	save();
}

export function remove(id) {
	todos = todos.filter((todo) => todo.id !== id);
	save();
}
