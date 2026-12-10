const q = document.getElementById("q"), chips = [...document.querySelectorAll(".chip")],
      posts = [...document.querySelectorAll(".post")], none = document.getElementById("none");
let tag = "";
function apply() {
  const term = q.value.trim().toLowerCase();
  let n = 0;
  posts.forEach(p => {
    const ok = (!tag || p.dataset.tags.split(",").includes(tag)) && p.dataset.text.includes(term);
    p.hidden = !ok; if (ok) n++;
  });
  none.hidden = n > 0;
}
chips.forEach(c => c.addEventListener("click", () => {
  tag = c.dataset.t;
  chips.forEach(x => x.setAttribute("aria-pressed", x === c));
  apply();
}));
q.addEventListener("input", apply);
