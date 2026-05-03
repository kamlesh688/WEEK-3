const THEME_KEY = "frontend_p3_theme";
const ACCENT_KEY = "frontend_p3_accent";
const themeToggleBtn = document.querySelector(".js-theme-toggle");
const themeStatus = document.querySelector(".js-theme-status");
const incrementBtn = document.querySelector(".js-increment");
const decrementBtn = document.querySelector(".js-decrement");
const resetBtn = document.querySelector(".js-reset");
const clearLogBtn = document.querySelector(".js-clear-log");
const focusToggleBtn = document.querySelector(".js-focus-toggle");
const focusStatus = document.querySelector(".js-focus-status");
const quoteBtn = document.querySelector(".js-quote-btn");
const quoteText = document.querySelector(".js-quote-text");
const counterValue = document.querySelector(".js-counter-value");
const counterMeta = document.querySelector(".js-counter-meta");
const counterProgress = document.querySelector(".js-counter-progress");
const messageInput = document.querySelector(".js-message-input");
const livePreview = document.querySelector(".js-live-preview");
const activityLog = document.querySelector(".js-activity-log");
const accentButtons = document.querySelectorAll(".js-accent-btn");
const toastStack = document.querySelector(".js-toast-stack");
const interactionCards = document.querySelectorAll(".js-interaction-card");
const backToTopButtons = document.querySelectorAll(".js-back-to-top");
const floatingTopButton = document.querySelector(".js-floating-top");
const heroContent = document.querySelector(".hero-content");
const revealSections = document.querySelectorAll(".section");

let count = 0;
const quotes = [
  "\"Great interfaces are felt before they are noticed.\"",
  "\"Small interactions create big user trust.\"",
  "\"Consistency is the secret ingredient of premium UI.\"",
  "\"Write code for humans first, then for machines.\"",
  "\"Ship, learn, refine, and repeat.\""
];

function updateCounterDisplay() {
  counterValue.textContent = String(count);
  const bounded = Math.min(Math.max(count, 0), 20);
  counterProgress.style.width = `${(bounded / 20) * 100}%`;

  if (count >= 20) {
    counterMeta.textContent = "Peak milestone unlocked. Excellent!";
  } else if (count >= 10) {
    counterMeta.textContent = "Great momentum. Keep pushing!";
  } else if (count > 0) {
    counterMeta.textContent = "Nice start. Build your streak.";
  } else if (count < 0) {
    counterMeta.textContent = "Negative mode active. Recover to zero.";
  } else {
    counterMeta.textContent = "Keep going to hit a milestone.";
  }
}

function updateThemeUI() {
  const isLight = document.body.classList.contains("is-light");
  themeToggleBtn.textContent = isLight ? "Switch to Dark Mode" : "Switch to Light Mode";
  themeStatus.textContent = `Current theme: ${isLight ? "Light" : "Dark"}`;
}

function updateFocusUI() {
  const enabled = document.body.classList.contains("is-focus");
  focusToggleBtn.textContent = enabled ? "Disable Focus Mode" : "Enable Focus Mode";
  focusStatus.textContent = `Focus mode: ${enabled ? "On" : "Off"}`;
}

function randomQuote() {
  const index = Math.floor(Math.random() * quotes.length);
  return quotes[index];
}

function scrollToTopSmooth() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function handleFloatingTopVisibility() {
  if (window.scrollY > 320) {
    floatingTopButton.classList.add("is-visible");
  } else {
    floatingTopButton.classList.remove("is-visible");
  }
}

function addLogEntry(message) {
  const item = document.createElement("li");
  item.textContent = `${new Date().toLocaleTimeString()} - ${message}`;
  activityLog.appendChild(item);
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  toastStack.appendChild(toast);

  window.setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(6px)";
    toast.style.transition = "opacity 0.2s ease, transform 0.2s ease";
  }, 1800);

  window.setTimeout(() => {
    toast.remove();
  }, 2200);
}

function applyAccent(accent) {
  const validAccents = new Set(["violet", "aurora", "emerald", "sunset"]);
  const nextAccent = validAccents.has(accent) ? accent : "violet";
  document.body.setAttribute("data-accent", nextAccent);
  localStorage.setItem(ACCENT_KEY, nextAccent);

  accentButtons.forEach((button) => {
    const isActive = button.dataset.accent === nextAccent;
    button.classList.toggle("is-active", isActive);
  });
}

function loadAccentPreference() {
  const saved = localStorage.getItem(ACCENT_KEY) || "violet";
  applyAccent(saved);
}

function saveThemePreference() {
  const isLight = document.body.classList.contains("is-light");
  localStorage.setItem(THEME_KEY, isLight ? "light" : "dark");
}

function loadThemePreference() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === "light") {
    document.body.classList.add("is-light");
  } else {
    document.body.classList.remove("is-light");
  }
}

themeToggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("is-light");
  saveThemePreference();
  updateThemeUI();
  addLogEntry("Theme toggled.");
  showToast("Theme updated");
});

incrementBtn.addEventListener("click", () => {
  count += 1;
  updateCounterDisplay();
  addLogEntry(`Counter increased to ${count}.`);
  if (count === 10 || count === 20) {
    showToast(`Milestone reached: ${count}`);
  }
});

decrementBtn.addEventListener("click", () => {
  count -= 1;
  updateCounterDisplay();
  addLogEntry(`Counter decreased to ${count}.`);
});

resetBtn.addEventListener("click", () => {
  count = 0;
  updateCounterDisplay();
  addLogEntry("Counter reset to 0.");
  showToast("Counter reset");
});

messageInput.addEventListener("input", (event) => {
  const value = event.target.value.trim();
  livePreview.textContent = value || "Live preview appears here.";
  addLogEntry("Live preview updated.");
});

clearLogBtn.addEventListener("click", () => {
  activityLog.textContent = "";
  addLogEntry("Activity log cleared.");
  showToast("Log cleared");
});

focusToggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("is-focus");
  updateFocusUI();
  addLogEntry("Focus mode toggled.");
  showToast(document.body.classList.contains("is-focus") ? "Focus mode enabled" : "Focus mode disabled");
});

quoteBtn.addEventListener("click", () => {
  quoteText.textContent = randomQuote();
  addLogEntry("New motivation quote generated.");
  showToast("New quote generated");
});

backToTopButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    scrollToTopSmooth();
    showToast("Returned to top");
  });
});

accentButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const accent = button.dataset.accent;
    applyAccent(accent);
    addLogEntry(`Accent changed to ${accent}.`);
    showToast(`Accent: ${accent}`);
  });
});

document.querySelectorAll(".btn-primary, .btn-secondary").forEach((button) => {
  button.addEventListener("click", (event) => {
    const ripple = document.createElement("span");
    ripple.className = "btn-ripple";
    ripple.style.left = `${event.offsetX}px`;
    ripple.style.top = `${event.offsetY}px`;
    button.appendChild(ripple);
    window.setTimeout(() => ripple.remove(), 620);
  });
});

interactionCards.forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 8;
    const rotateX = ((y / rect.height) - 0.5) * -8;
    card.classList.add("is-tilting");
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.classList.remove("is-tilting");
    card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  });
});

window.addEventListener("scroll", handleFloatingTopVisibility);

window.addEventListener("mousemove", (event) => {
  if (!heroContent) {
    return;
  }

  const xRatio = (event.clientX / window.innerWidth) - 0.5;
  const yRatio = (event.clientY / window.innerHeight) - 0.5;
  const rotateY = xRatio * 4;
  const rotateX = yRatio * -3;
  heroContent.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});

window.addEventListener("mouseleave", () => {
  if (heroContent) {
    heroContent.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
  }
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

revealSections.forEach((section) => {
  if (!section.classList.contains("hero")) {
    section.classList.add("reveal-item");
    revealObserver.observe(section);
  }
});

window.addEventListener("load", () => {
  loadThemePreference();
  loadAccentPreference();
  updateThemeUI();
  updateFocusUI();
  updateCounterDisplay();
  addLogEntry("Page loaded and state initialized.");
  quoteText.textContent = randomQuote();
  handleFloatingTopVisibility();
  showToast("Interactive UI ready");
});
