export function save(data) {
  localStorage.setItem("todoAppData", JSON.stringify(data));
}

export function load() {
  const raw = localStorage.getItem("todoAppData");
  return raw ? JSON.parse(raw) : null;
}
