// Переключение вкладок по адресу после знака #
document.documentElement.classList.add("js");

const pages = [...document.querySelectorAll(".page")];
const works = [...document.querySelectorAll(".work")];
const videos = [...document.querySelectorAll("video")];

function show() {
  let id = location.hash.slice(1) || "home";
  if (id === "works") id = "w21";
  const work = works.find(w => w.id === id);
  let pageId = work ? "works" : id;
  if (!pages.some(p => p.id === pageId)) pageId = "home";

  pages.forEach(p => p.classList.toggle("on", p.id === pageId));
  works.forEach(w => w.classList.toggle("on", w === work));
  videos.forEach(v => v.pause());

  document.querySelectorAll(".top nav a").forEach(a => mark(a, a.hash === "#" + pageId));
  document.querySelectorAll(".sub a").forEach(a => mark(a, work && a.hash === "#" + work.id));
  window.scrollTo(0, 0);
}

function mark(link, active) {
  if (active) link.setAttribute("aria-current", "page");
  else link.removeAttribute("aria-current");
}

window.addEventListener("hashchange", show);
show();
// При открытии по прямой ссылке браузер сам прокручивает к разделу: возвращаем шапку
window.addEventListener("load", () => setTimeout(() => window.scrollTo(0, 0), 0));

videos.forEach(v => {
  // Одновременно играет только одно видео
  v.addEventListener("play", () => videos.forEach(o => { if (o !== v) o.pause(); }));
  // Сообщение, если файл видео не найден
  v.addEventListener("error", () => {
    if (v.parentNode.querySelector(".error")) return;
    const p = document.createElement("p");
    p.className = "error";
    p.textContent = "Видео не загрузилось. Проверьте, что папка video лежит рядом с index.html.";
    v.after(p);
  });
});

// Экран LCD на главной показывает надписи из работ
const texts = [
  ["Binary Battle!", "Press # to start"],
  ["CORRECT!", "9 = 1001   +1"],
  ["Dist: 33 cm", "\u2588".repeat(11)],
  ["Dist: 4 cm", "  *** STOP! ***"]
];
let n = 0;
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  setInterval(() => {
    n = (n + 1) % texts.length;
    document.getElementById("lcd1").textContent = texts[n][0];
    document.getElementById("lcd2").textContent = texts[n][1];
  }, 3000);
}
