const $ = <T extends HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const id = <T extends HTMLElement>(s: string) => document.getElementById(s) as T;
const menu = document.querySelector<HTMLButtonElement>(".top__menu")!, mnav = id("mnav");
const toggle = (open: boolean) => { menu.setAttribute("aria-expanded", String(open)); mnav.hidden = !open; menu.textContent = open ? "Закрити" : "Меню"; };
menu.addEventListener("click", () => toggle(mnav.hidden));
mnav.addEventListener("click", (e) => { if ((e.target as HTMLElement).closest("a")) toggle(false); });
addEventListener("keydown", (e) => { if (e.key === "Escape" && !mnav.hidden) { toggle(false); menu.focus(); } });

// Price skyline: every figure comes from the published minimum price per square metre.
const fmt = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
const bars = $<HTMLButtonElement>(".bar"), area = id<HTMLInputElement>("area"), budget = id<HTMLInputElement>("budget");
let current = bars[0];
const word = (n: number) => (n === 1 ? "будинок" : n < 5 ? "будинки" : "будинків");
const draw = () => {
  const a = +area.value, m = +budget.value; let n = 0;
  bars.forEach((x) => { const ok = +x.dataset.price! * a <= m; x.classList.toggle("is-out", !ok); if (ok) n++; x.setAttribute("aria-pressed", String(x === current)); });
  id("area-o").textContent = `${a} м²`; id("budget-o").textContent = `${fmt(m)} $`;
  id("sum").textContent = n === bars.length ? "У бюджет вкладаються всі 8 будинків" : n ? `У бюджет ${n === 1 ? "вкладається" : "вкладаються"} ${n} ${word(n)} з 8` : `За ${a} м² найменша сума ${fmt(a * 1100)} $`;
  id("s-name").textContent = current.dataset.name!; id("s-meta").textContent = `${current.dataset.addr}. ${current.dataset.status}`;
  id("s-cost").textContent = `${a} м² від ${fmt(a * +current.dataset.price!)} $`;
  [area, budget].forEach((r) => r.style.setProperty("--v", `${((+r.value - +r.min) / (+r.max - +r.min)) * 100}%`));
};
bars.forEach((x) => x.addEventListener("click", () => { current = x; draw(); }));
[area, budget].forEach((r) => r.addEventListener("input", draw));
draw();

const pics = $(".stage img"), entries = $<HTMLButtonElement>(".entry");
const show = (x: HTMLButtonElement) => { entries.forEach((e) => e.setAttribute("aria-pressed", String(e === x))); pics.forEach((p, n) => p.classList.toggle("on", n === +x.dataset.i!)); };
entries.forEach((x) => { x.addEventListener("click", () => show(x)); x.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") show(x); }); });
const bar = document.querySelector<HTMLElement>(".callbar")!;
new IntersectionObserver(([e]) => { bar.classList.toggle("is-on", !e.isIntersecting); bar.inert = e.isIntersecting; }).observe(id("hero"));
