(() => {
  document.documentElement.classList.add("js");
  const nav = document.querySelector("nav");
  const toggle = document.getElementById("menu-button");
  const links = document.getElementById("nav-items");
  const menus = [...nav.querySelectorAll("details")];
  function closeMenus() {
    for (const menu of menus) menu.open = false;
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }
  toggle.addEventListener("click", () => {
    toggle.setAttribute("aria-expanded", String(links.classList.toggle("open")));
  });
  for (const menu of menus) {
    menu.addEventListener("toggle", () => {
      if (menu.open) for (const other of menus) if (other !== menu) other.open = false;
    });
  }
  document.addEventListener("click", e => { if (!nav.contains(e.target) || e.target.closest("a")) closeMenus(); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && nav.contains(document.activeElement)) {
      const focus = window.getComputedStyle(toggle).display === "none" ? nav.querySelector("details[open] summary") : toggle;
      closeMenus();
      if (focus) focus.focus();
    }
  });
  const form = document.getElementById("filters");
  if (!form) {
    const followOldLink = () => {
      const id = location.hash.slice(1);
      const link = document.getElementById(id);
      if (link && link.matches("a[data-method]")) location.replace(link.href);
    };
    followOldLink();
    window.addEventListener("hashchange", followOldLink);
    return;
  }
  const items = [...document.querySelectorAll("tr[data-family]")];
  function filter() {
    const query = form.elements.search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let count = 0;
    for (const row of items) {
      const visible = (!form.elements.family.value || row.dataset.family === form.elements.family.value)
        && (!form.elements.target.value || row.dataset.target === form.elements.target.value)
        && query.every(x => row.dataset.search.includes(x));
      row.hidden = !visible;
      if (visible) count++;
    }
    document.getElementById("status").textContent = count + " of " + items.length + " entries";
    document.getElementById("empty").hidden = count !== 0;
  }
  form.hidden = false;
  form.addEventListener("submit", e => e.preventDefault());
  form.addEventListener("input", filter);
  form.addEventListener("change", filter);
  form.addEventListener("reset", () => setTimeout(filter, 0));
  filter();
})();
