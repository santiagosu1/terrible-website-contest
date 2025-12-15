const btn = document.getElementById("movingBtn");
let scale = 1;
const scaleStep = 0.85;
let initialLeft = null;
let initialTop = null;

const messages = [
  "Almost there 👀",
  "Try again 😈",
  "So close!",
  "Oops!",
  "Nope 😂",
  "Click faster!",
  "Nice try",
  "You wish 😏",
  "Error 404: Prize not found",
  "LOL"
];

let messageIndex = 0;

btn.addEventListener("click", (e) => {
  e.stopPropagation();

  if (initialLeft === null && initialTop === null) {
    const rect = btn.getBoundingClientRect();
    initialLeft = rect.left;
    initialTop = rect.top;
  }

  const isLastMessage = messageIndex === messages.length - 1;

  const text = document.createElement("span");
  text.textContent = messages[messageIndex];
  text.className = "floating-text";
  const duration = isLastMessage ? 4000 : 2000;
  text.style.left = `${Math.random() * (window.innerWidth - 200)}px`;
  text.style.top = `${Math.random() * (window.innerHeight - 50)}px`;

  document.body.appendChild(text);
  setTimeout(() => text.remove(), duration);

  if (isLastMessage) {
    btn.style.left = `${initialLeft}px`;
    btn.style.top = `${initialTop}px`;
    btn.style.transform = "scale(1)";
    scale = 1;
    return;
  }

  const btnWidth = btn.offsetWidth;
  const btnHeight = btn.offsetHeight;

  btn.style.left = `${Math.random() * (window.innerWidth - btnWidth)}px`;
  btn.style.top = `${Math.random() * (window.innerHeight - btnHeight)}px`;
  scale *= scaleStep;
  btn.style.transform = `scale(${scale})`;

  messageIndex++;
});

window.addEventListener('DOMContentLoaded', () => {
  const divs = document.querySelectorAll('.click-here-1, .click-here-2, .click-here-3');

  if (divs.length === 0) return;

  function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  }
  setInterval(() => {
    divs.forEach(div => {
      div.style.backgroundColor = getRandomColor();
    });
  }, 500);
});
