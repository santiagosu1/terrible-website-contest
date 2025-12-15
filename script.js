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
let clickCount = 0;
const homerGif = './assets/homer-gif.gif';
const danceGif = './assets/dance-gif.gif';
const harryGif = './assets/harry-gif.gif';
const audioSrc = './assets/Homero diciendo hola 😀.mp3';

btn.addEventListener("click", (e) => {
  e.stopPropagation();
  clickCount++;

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

  if (clickCount % 3 === 0) {
    createGif(danceGif, false);
  } else {

    const existingGifs = Array.from(document.querySelectorAll(".multiplying-gif"));
    
    if (existingGifs.length === 0) {
      createGif(homerGif, true);
    } else {
      existingGifs.forEach(original => {
        createGif(homerGif, true);
      });
    }
  }
  const totalGifs = document.querySelectorAll(".multiplying-gif, img[src*='dance-gif']").length;
  if (totalGifs > 10) {
    createGif(harryGif, false, true); 
  }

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

function createGif(src, isMultiplying, isLarge = false) {
  const gif = document.createElement("img");
  gif.src = src;
  if (isMultiplying) gif.className = "multiplying-gif";
  gif.style.position = "absolute";
  gif.style.width = isLarge ? "200px" : "100px";
  gif.style.height = isLarge ? "200px" : "100px";
  gif.style.left = `${Math.random() * (window.innerWidth - (isLarge ? 200 : 100))}px`;
  gif.style.top = `${Math.random() * (window.innerHeight - (isLarge ? 200 : 100))}px`;
  document.body.appendChild(gif);

  setTimeout(() => gif.remove(), 4000);

  const audio = new Audio(audioSrc);
  audio.play();
}
