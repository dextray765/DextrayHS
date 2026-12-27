const dlLink = document.getElementById("dl-link");
const dlOff = document.getElementById("dl-off");
if (dlLink && dlOff) {
  const hasLink = dlLink.getAttribute("href");
  dlLink.hidden = !hasLink;
  dlOff.hidden = !!hasLink;
}
const pages = [...document.querySelectorAll("main .page")];
const pageById = new Map(pages.map((p) => [p.id, p]));
const navEl = document.getElementById("nav");
function show() {
  const id = pageById.has(location.hash.slice(1))
    ? location.hash.slice(1)
    : "overview";
  pages.forEach((sec) =>
    sec.classList.toggle("active", sec === pageById.get(id)),
  );
  navEl.querySelectorAll("a").forEach((a) => {
    if (a.getAttribute("href") === `#${id}`)
      a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  if (!matchMedia("(prefers-reduced-motion:reduce)").matches) {
    [...pageById.get(id).children].forEach((el, i) =>
      el.animate(
        [
          { opacity: 0, transform: "translateY(18px)" },
          { opacity: 1, transform: "none" },
        ],
        {
          duration: 420,
          delay: i * 70,
          easing: "cubic-bezier(.2,.7,.2,1)",
          fill: "backwards",
        },
      ),
    );
  }
  const cur = navEl.querySelector("[aria-current]");
  if (cur) navEl.scrollLeft = cur.offsetLeft - navEl.offsetLeft - 12;
}
addEventListener("hashchange", () => {
  show();
  scrollTo(0, 0);
});
show();
