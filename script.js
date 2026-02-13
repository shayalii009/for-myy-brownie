const btn = document.getElementById("openBtn");
const startScreen = document.getElementById("start-screen");
const heart = document.getElementById("heart-container");
const letter = document.getElementById("letter");
const kisses = document.getElementById("kisses");

btn.addEventListener("click", () => {
  startScreen.style.display = "none";
  heart.classList.remove("hidden");

  // Show letter after heart pop
  setTimeout(() => {
    letter.classList.remove("hidden");
  }, 1200);

  // Create kisses
  setInterval(createKiss, 400);
});

function createKiss() {
  const kiss = document.createElement("div");
  kiss.classList.add("kiss");
  kiss.innerText = "💋";

  kiss.style.left = Math.random() * 100 + "vw";
  kiss.style.bottom = "0px";

  kisses.appendChild(kiss);

  setTimeout(() => {
    kiss.remove();
  }, 4000);
}
