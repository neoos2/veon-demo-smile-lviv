// Header compaction on scroll, the phone menu, and the active station of the life line.
const root = document.documentElement;
const header = document.querySelector<HTMLElement>("[data-header]");

// 1. Header: compact after the first 24 px of scrolling.
if (header) {
  const onScroll = () => header.classList.toggle("is-compact", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

// 2. Phone menu: full-screen list of anchors and two numbers.
const btn = document.querySelector<HTMLButtonElement>("[data-menu-btn]");
const nav = document.getElementById("site-nav");
if (btn && nav) {
  const label = btn.querySelector<HTMLElement>("[data-menu-label]");
  const setOpen = (open: boolean) => {
    btn.setAttribute("aria-expanded", String(open));
    root.classList.toggle("menu-open", open);
    if (label) label.textContent = open ? "Закрити меню" : "Меню";
  };
  btn.addEventListener("click", () => setOpen(btn.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (e) => {
    if ((e.target as HTMLElement).closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && root.classList.contains("menu-open")) { setOpen(false); btn.focus(); }
  });
  window.matchMedia("(min-width: 1024px)").addEventListener("change", () => setOpen(false));
}

// 3. Active stage: the dot of the stage in view fills with the leaf colour; the matching hero station follows.
const stages = document.querySelectorAll<HTMLElement>("[data-stage]");
const stations = document.querySelectorAll<HTMLElement>("[data-station]");
if (stages.length && "IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const id = (e.target as HTMLElement).id;
      stages.forEach((s) => s.classList.toggle("is-active", s === e.target));
      stations.forEach((a) => a.classList.toggle("is-active", a.dataset.station === id));
    }
  }, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });
  stages.forEach((s) => io.observe(s));
}
