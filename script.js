const countEl = document.getElementById("count");
const incrementBtn = document.getElementById("increment-btn");
const resetBtn = document.getElementById("reset-btn");

let count = 0;

function render() {
  countEl.textContent = count;
}

incrementBtn.addEventListener("click", () => {
  count += 1;
  render();
});

resetBtn.addEventListener("click", () => {
  count = 0;
  render();
});