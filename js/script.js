"use strict";

const screens = [...document.querySelectorAll("[data-screen]")];
const progressBar = document.querySelector("#progress-bar");
const progressLabel = document.querySelector("#progress-label");
const progressCount = document.querySelector("#progress-count");
const nameInput = document.querySelector("#visitor-name");
const nameError = document.querySelector("#name-error");
const vibeError = document.querySelector("#vibe-error");
const vibeOptions = document.querySelector("#vibe-options");
const revealButton = document.querySelector("#reveal-button");
const gift = document.querySelector("#gift");
const celebration = document.querySelector("#celebration");
const shareStatus = document.querySelector("#share-status");

const progressSteps = {
  welcome: ["A little beginning", "01", 25],
  name: ["Make it personal", "02", 50],
  vibe: ["Set an intention", "03", 75],
  reveal: ["Your surprise awaits", "04", 100],
  result: ["Your year begins", "04", 100]
};

const wishes = {
  growth: [
    "May 2027 be the year you discover how much you're capable of. Keep learning, keep growing and never underestimate small beginnings.",
    "May every new skill you try and every kind word you give yourself help you grow into someone you’re proud to be.",
    "May you find joy in progress, patience in the hard bits and the courage to keep becoming.",
    "May your curiosity lead you somewhere wonderful, and may you celebrate each small step along the way.",
    "May you look back at the end of this year and see just how far your brave, steady effort has carried you.",
    "May 2027 bring fresh ideas, good lessons and the confidence to begin before you feel completely ready.",
    "May you make room for mistakes, learn something from each one and keep showing up for your own growth.",
    "May you bloom in your own time, with people and possibilities around you that help you thrive."
  ],
  adventure: [
    "May this year take you somewhere new, bring delightful surprises your way and give you the courage to say yes to a different path.",
    "May 2027 fill your days with new places, curious detours and stories you’ll be excited to tell.",
    "May you find the nerve to try what you’ve been wondering about and the wonder to enjoy wherever it takes you.",
    "May this year make the familiar feel fresh and the unknown feel a little less far away.",
    "May you collect passport stamps or neighborhood discoveries, meet kind strangers and come home with a wider world.",
    "May your plans leave room for happy accidents, open doors and one more little adventure.",
    "May you step outside your usual orbit and find something lovely waiting just beyond it.",
    "May 2027 bring bold beginnings, memorable journeys and the feeling that life is full of possibilities."
  ],
  peace: [
    "May you find happiness in the little things, peace in difficult moments and time for the people and things that truly matter.",
    "May 2027 give you softer mornings, room to breathe and the calm of knowing you don’t have to do it all at once.",
    "May you make space for rest without guilt, choose what feels right and find steadiness even when life gets loud.",
    "May your year be gentle where it can be, and may you meet the harder days with kindness toward yourself.",
    "May you notice the quiet joys: a warm cup, an easy laugh and a moment that asks nothing of you.",
    "May you feel grounded in what matters and free to let go of what doesn’t.",
    "May your days hold a little more balance, a little less hurry and the comfort of being exactly where you are.",
    "May peace find you in ordinary moments and stay with you as you make room for a life that feels like yours."
  ],
  success: [
    "May your dedication turn into achievements, your efforts open new doors and your dreams become something you actively work towards.",
    "May 2027 bring focus for the big goals, patience for the long road and the satisfaction of seeing your work take shape.",
    "May each brave first step lead to progress, and may you remember to celebrate how much you’ve already done.",
    "May the right opportunities meet your hard work, and may you trust yourself to make the most of them.",
    "May your plans feel possible, your persistence pay off and your definition of success keep growing with you.",
    "May you find the discipline to keep going and the flexibility to take a better route when one appears.",
    "May 2027 reward your effort with meaningful wins and give you the confidence to reach for what’s next.",
    "May your ambition stay bright, your priorities stay true and your achievements feel every bit your own."
  ],
  memories: [
    "May 2027 be filled with laughter, meaningful friendships, unexpected happiness and moments worth remembering.",
    "May your year bring long conversations, spontaneous plans and ordinary days that turn into favorite memories.",
    "May you make time for the people who make you feel most yourself and the little traditions that bring you joy.",
    "May there be more photos you love, more laughter you can’t explain and more moments you wish could last longer.",
    "May 2027 surprise you with good company, kind gestures and stories you’ll tell for years.",
    "May your calendar hold fewer maybes and more days spent doing something lovely with someone you love.",
    "May the best moments arrive unannounced, and may you be right there to notice them.",
    "May you find delight in the everyday and gather a year’s worth of reasons to smile when you look back."
  ]
};

const challenges = {
  growth: [
    "Learn something new for at least 20 minutes today.",
    "Write down one thing you learned this week and one thing you want to explore next.",
    "Read a few pages of something that makes you curious.",
    "Practice a skill you care about for 15 focused minutes.",
    "Ask someone you admire how they got started at something.",
    "Choose one small habit that would make tomorrow a little better.",
    "Try a beginner lesson in a subject you’ve always wondered about.",
    "Give yourself credit for one way you’ve grown over the past year."
  ],
  adventure: [
    "Try something you have never done before.",
    "Take a different route today and notice what you discover.",
    "Visit a nearby place you’ve never stopped to explore.",
    "Say yes to one small, safe thing outside your usual routine.",
    "Make a mini-plan for somewhere you’d love to go this year.",
    "Taste something new or make a familiar recipe a different way.",
    "Start a conversation with someone you’d like to know better.",
    "Spend an hour exploring your neighborhood like a visitor."
  ],
  peace: [
    "Take 10 minutes away from your phone and enjoy the present.",
    "Step outside, take a few slow breaths and notice the sky.",
    "Make one small part of your space feel calmer.",
    "Write down something you can let wait until tomorrow.",
    "Give yourself a real break today, even if it’s only ten minutes.",
    "Enjoy a meal without multitasking or rushing through it.",
    "Say no to one thing that isn’t right for you today.",
    "Before bed, name one ordinary moment that felt good."
  ],
  success: [
    "Write down one goal and the smallest step you can take towards it.",
    "Spend 15 minutes moving one important task forward.",
    "Break a big goal into three small, doable next steps.",
    "Clear one distraction from the space where you do your best work.",
    "Send the email or ask the question that could open a door.",
    "Choose one priority for tomorrow before the day begins.",
    "Look at a goal you care about and decide what ‘progress’ means this week.",
    "Celebrate one thing you finished recently, however small."
  ],
  memories: [
    "Send a heartfelt message to someone you appreciate.",
    "Make a plan with someone you’ve been meaning to catch up with.",
    "Take a photo of one small thing you want to remember today.",
    "Share a favorite memory with the person who was there with you.",
    "Put on a song that makes you happy and enjoy it without multitasking.",
    "Ask someone you love about a moment from their year.",
    "Make an ordinary moment feel special with a tiny celebration.",
    "Write down one thing you hope to do with your favorite people this year."
  ]
};

const state = { name: "", vibe: "", lastWish: "", lastChallenge: "" };

function showScreen(screenName) {
  screens.forEach((screen) => {
    const active = screen.dataset.screen === screenName;
    screen.hidden = !active;
    screen.classList.toggle("is-active", active);
  });
  const [label, count, percent] = progressSteps[screenName];
  progressLabel.textContent = label;
  progressCount.innerHTML = `${count} <span>/ 04</span>`;
  progressBar.style.width = `${percent}%`;
  if (screenName !== "result") shareStatus.textContent = "";
}

function chooseDifferent(items, previous) {
  const options = items.filter((item) => item !== previous);
  return options[Math.floor(Math.random() * options.length)];
}

function renderGreeting() {
  state.lastWish = chooseDifferent(wishes[state.vibe], state.lastWish);
  document.querySelector("#greeting-name").textContent = state.name;
  document.querySelector("#greeting-message").textContent = state.lastWish;
  renderChallenge(true);
}

function renderChallenge(avoidRepeat) {
  const list = challenges[state.vibe];
  state.lastChallenge = chooseDifferent(list, avoidRepeat ? "" : state.lastChallenge);
  document.querySelector("#challenge-copy").textContent = state.lastChallenge;
}

function launchCelebration() {
  celebration.replaceChildren();
  const colors = ["#e8c987", "#b8a9e7", "#fbf2da", "#d999a1", "#a9cdb6"];
  for (let index = 0; index < 70; index += 1) {
    const piece = document.createElement("span");
    const delay = Math.random() * 1.6;
    piece.className = "confetti";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.backgroundColor = colors[index % colors.length];
    piece.style.setProperty("--fall-time", `${2.5 + Math.random() * 2.2}s`);
    piece.style.setProperty("--drift", `${Math.round((Math.random() - 0.5) * 170)}px`);
    piece.style.setProperty("--spin", `${Math.round(Math.random() * 900 - 450)}deg`);
    piece.style.animationDelay = `${delay}s`;
    celebration.append(piece);
  }
  window.setTimeout(() => celebration.replaceChildren(), 6500);
}

function getShareText() {
  return `Happy New Year 2027! 🎉\n\n${state.name}, ${state.lastWish}\n\nI just received my personalized New Year wish!\n\nTry yours here: ${window.location.href}`;
}

async function copyShareText() {
  try {
    await navigator.clipboard.writeText(getShareText());
    shareStatus.textContent = "Your wish is copied and ready to share.";
    return true;
  } catch (error) {
    const textArea = document.createElement("textarea");
    textArea.value = getShareText();
    textArea.setAttribute("readonly", "");
    textArea.style.position = "fixed";
    textArea.style.opacity = "0";
    document.body.append(textArea);
    textArea.select();
    const copied = document.execCommand("copy");
    textArea.remove();
    if (copied) shareStatus.textContent = "Your wish is copied and ready to share.";
    return copied;
  }
}

function buildStarField() {
  const field = document.querySelector("#star-field");
  const amount = window.matchMedia("(max-width: 600px)").matches ? 35 : 60;
  const fragment = document.createDocumentFragment();
  for (let index = 0; index < amount; index += 1) {
    const star = document.createElement("span");
    star.className = "star-dot";
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.setProperty("--opacity", `${0.2 + Math.random() * 0.55}`);
    star.style.setProperty("--duration", `${2.2 + Math.random() * 4}s`);
    star.style.animationDelay = `${Math.random() * 4}s`;
    fragment.append(star);
  }
  field.append(fragment);
}

document.querySelectorAll("[data-go]").forEach((button) => {
  button.addEventListener("click", () => showScreen(button.dataset.go));
});

document.querySelector("#name-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim().replace(/\s+/gu, " ");
  if (!name) {
    nameError.textContent = "Please enter your name to continue.";
    nameInput.setAttribute("aria-invalid", "true");
    nameInput.focus();
    return;
  }
  nameError.textContent = "";
  nameInput.removeAttribute("aria-invalid");
  state.name = name;
  showScreen("vibe");
});

nameInput.addEventListener("input", () => {
  if (nameInput.value.trim()) {
    nameError.textContent = "";
    nameInput.removeAttribute("aria-invalid");
  }
});

vibeOptions.addEventListener("click", (event) => {
  const card = event.target.closest("[data-vibe]");
  if (!card) return;
  state.vibe = card.dataset.vibe;
  vibeOptions.querySelectorAll("[data-vibe]").forEach((option) => {
    option.setAttribute("aria-checked", String(option === card));
  });
  vibeError.textContent = "";
});

vibeOptions.addEventListener("keydown", (event) => {
  if (!["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft"].includes(event.key)) return;
  const cards = [...vibeOptions.querySelectorAll("[data-vibe]")];
  const currentIndex = cards.indexOf(document.activeElement);
  if (currentIndex < 0) return;
  event.preventDefault();
  const direction = ["ArrowDown", "ArrowRight"].includes(event.key) ? 1 : -1;
  cards[(currentIndex + direction + cards.length) % cards.length].focus();
});

revealButton.addEventListener("click", () => {
  if (!state.vibe) {
    vibeError.textContent = "Choose the wish that feels right for you.";
    vibeOptions.querySelector("[data-vibe]").focus();
    return;
  }
  document.querySelector("#reveal-name").textContent = state.name;
  showScreen("reveal");
  gift.classList.remove("is-opening");
  void gift.offsetWidth;
  window.setTimeout(() => {
    gift.classList.add("is-opening");
    document.querySelector("#reveal-caption").textContent = "Unwrapping a little hope for your year...";
  }, 350);
  window.setTimeout(() => {
    renderGreeting();
    showScreen("result");
    launchCelebration();
  }, 2450);
});

document.querySelector("#another-challenge").addEventListener("click", () => renderChallenge(false));
document.querySelector("#copy-button").addEventListener("click", copyShareText);

document.querySelector("#share-button").addEventListener("click", async () => {
  const shareData = { title: "Hello, 2027!", text: getShareText(), url: window.location.href };
  if (navigator.share) {
    try {
      await navigator.share(shareData);
      shareStatus.textContent = "Your New Year wish is on its way.";
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
    }
  }
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(getShareText())}`;
  const popup = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  if (!popup) {
    const copied = await copyShareText();
    if (!copied) shareStatus.textContent = "Sharing isn’t available here. Please copy the page address to share.";
  } else {
    shareStatus.textContent = "WhatsApp opened with your wish ready to send.";
  }
});

document.querySelector("#restart-button").addEventListener("click", () => {
  state.name = "";
  state.vibe = "";
  state.lastWish = "";
  state.lastChallenge = "";
  nameInput.value = "";
  nameError.textContent = "";
  vibeError.textContent = "";
  vibeOptions.querySelectorAll("[data-vibe]").forEach((card) => card.setAttribute("aria-checked", "false"));
  gift.classList.remove("is-opening");
  showScreen("welcome");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

buildStarField();
