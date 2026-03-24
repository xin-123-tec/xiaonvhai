const cheerBtn = document.getElementById("cheerBtn");
const countEl = document.getElementById("count");

let cheerCount = 0;

cheerBtn?.addEventListener("click", () => {
  cheerCount += 1;
  countEl.textContent = String(cheerCount);
});
