
const teddy = document.getElementById("teddy");
const stage = document.getElementById("teddyStage");
const message = document.getElementById("message");
const caption = document.getElementById("stageCaption");
const effects = document.getElementById("effects");

const compliments = [
  "Your smile is more beautiful than a thousand stars. ✨",
  "You're someone's favourite notification. ❤️",
  "You make ordinary moments feel magical.",
  "Never forget how wonderfully special you are. 🌸",
  "If happiness had a face, it would look like yours.",
  "You deserve flowers, hugs and endless happiness. 🌷",
  "The world feels a little brighter because you're in it.",
  "You are beautiful, even on days you don't feel like it."
];

const comfortMessages = [
  "It's okay to have difficult days. I'm sending you the biggest hug. 🫂",
  "Take a deep breath, beautiful. You don't have to figure everything out today.",
  "You're stronger than you think. I'm cheering for you! ❤️",
  "Even the stars need darkness to shine. Your light will return. ✨",
  "You deserve kindness, especially from yourself. 💗"
];

function randomItem(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function say(text, title) {
  message.textContent = text;
  caption.textContent = title;
}

function createHeart(x, y, symbol = "❤️") {
  const heart = document.createElement("span");
  heart.className = "heart";
  heart.textContent = symbol;
  heart.style.left = x + "px";
  heart.style.top = y + "px";
  heart.style.fontSize = (15 + Math.random() * 20) + "px";

  effects.appendChild(heart);
  setTimeout(() => heart.remove(), 1800);
}

function heartShower(count = 12) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const x = window.innerWidth * (.2 + Math.random() * .6);
      const y = window.innerHeight * (.4 + Math.random() * .3);
      createHeart(x, y, randomItem(["❤️", "💕", "💗", "💖"]));
    }, i * 100);
  }
}

function animate(action, duration = 1000) {
  stage.classList.remove("hug", "kiss", "dance", "wave");
  void stage.offsetWidth;
  stage.classList.add(action);

  if (action !== "dance") {
    setTimeout(() => stage.classList.remove(action), duration);
  }
}

// Hug
document.getElementById("hugBtn").addEventListener("click", () => {
  animate("hug", 1000);
  say("Sending you the warmest, tightest virtual hug! Never feel alone. 🫂",
      "Teddy is giving you a big hug!");
  heartShower(14);
});

// Kiss
document.getElementById("kissBtn").addEventListener("click", () => {
  animate("kiss", 900);
  say("Muaaah! A thousand little kisses just for you! 😘",
      "Teddy is sending you kisses!");
  heartShower(10);
});

// Compliment
document.getElementById("complimentBtn").addEventListener("click", () => {
  say(randomItem(compliments), "A little compliment for you ♡");
  animate("wave");
  createHeart(
    stage.getBoundingClientRect().left + 180,
    stage.getBoundingClientRect().top + 100,
    "💗"
  );
});

// Dance
const danceBtn = document.getElementById("danceBtn");

danceBtn.addEventListener("click", () => {
  const dancing = stage.classList.contains("dance");

  stage.classList.remove("hug", "kiss", "wave");

  if (dancing) {
    stage.classList.remove("dance");
    say("That was fun! Want another dance? 💃",
        "Teddy is taking a little break!");
  } else {
    stage.classList.add("dance");
    say("Let's forget everything and dance together! 🎶",
        "Teddy is dancing just for you!");
    heartShower(12);
  }
});

// Comfort mode
document.getElementById("comfortBtn").addEventListener("click", () => {
  stage.classList.remove("dance");
  say(randomItem(comfortMessages), "A little reminder from Teddy 💗");
  animate("hug");
  heartShower(8);
});

// Surprise
document.getElementById("surpriseBtn").addEventListener("click", () => {
  showGift();
});

function showGift() {
  const overlay = document.createElement("div");
  overlay.className = "gift";

  overlay.innerHTML = `
    <div class="gift-content">
      <div style="font-size:55px">🎁</div>
      <h2>A Little Secret!</h2>
      <p>
        If I could gift you one thing in this world,
        it would be the ability to see yourself through
        the eyes of someone who thinks you're wonderful. ❤️
        <br><br>
        You deserve every beautiful thing life has to offer.
      </p>
      <button class="close-gift">Close with love ♡</button>
    </div>
  `;

  document.body.appendChild(overlay);

  overlay.querySelector(".close-gift").addEventListener("click", () => {
    overlay.remove();
  });

  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) overlay.remove();
  });
}

// Night mode
document.getElementById("themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("night");

  const night = document.body.classList.contains("night");
  document.getElementById("themeBtn").textContent = night ? "☀" : "☾";

  say(
    night
      ? "A little teddy wishes you the sweetest dreams. 🌙"
      : "Good morning, beautiful sunshine! ☀️",
    night ? "Welcome to Teddy's dreamland" : "Welcome back, beautiful!"
  );
});

// Floating hearts when clicking the stage
stage.addEventListener("click", (event) => {
  createHeart(event.clientX, event.clientY);
});

// Subtle hearts following mouse movement
let lastHeart = 0;

document.addEventListener("mousemove", (event) => {
  const now = Date.now();

  if (now - lastHeart > 350 && Math.random() > .65) {
    createHeart(event.clientX, event.clientY, "♡");
    lastHeart = now;
  }
});

// Stop dance when another action begins
document.querySelectorAll(".action:not(#danceBtn)").forEach(button => {
  button.addEventListener("click", () => {
    stage.classList.remove("dance");
  });
});

console.log("Virtual Teddy Bear is ready! 🧸❤️");
