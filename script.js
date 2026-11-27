/* =========================
   WEDDING INVITATION SETTINGS
   Change the details in this object to personalize the invitation.
========================= */
const wedding = {
  groom: "Ahmad",
  bride: "Sarah",
  date: "2027-06-20T19:00:00",
  dateLabel: "Sunday, 20 June 2027",
  time: "7:00 PM",
  venue: "The Royal Wedding Hall",
  location: "Palestine",
  mapSearch: "The Royal Wedding Hall Palestine"
};

// Opening the envelope
const envelopeScreen = document.getElementById("envelopeScreen");
const envelopeButton = document.getElementById("openInvitation");
const invitation = document.getElementById("invitation");
const petalLayer = document.getElementById("petalLayer");
const sparkleLayer = document.getElementById("sparkleLayer");

envelopeButton.addEventListener("click", () => {
  if (envelopeButton.classList.contains("opening")) return;
  envelopeButton.classList.add("opening");
  createPetals(24);
  createSparkles(22);

  // Let the envelope animation finish before revealing the invitation.
  window.setTimeout(() => {
    envelopeScreen.classList.add("leaving");
    window.setTimeout(() => {
      envelopeScreen.classList.add("hidden");
      invitation.classList.remove("hidden");
      document.body.classList.add("invitation-open");
      observeRevealElements();
      window.scrollTo({ top: 0, behavior: "instant" });
    }, 850);
  }, 1150);
});

// Countdown timer
const weddingDate = new Date(wedding.date).getTime();
function updateCountdown() {
  const now = Date.now();
  const difference = weddingDate - now;
  const values = {
    days: Math.max(0, Math.floor(difference / (1000 * 60 * 60 * 24))),
    hours: Math.max(0, Math.floor((difference / (1000 * 60 * 60)) % 24)),
    minutes: Math.max(0, Math.floor((difference / (1000 * 60)) % 60)),
    seconds: Math.max(0, Math.floor((difference / 1000) % 60))
  };

  Object.entries(values).forEach(([id, value]) => {
    const element = document.getElementById(id);
    if (element) element.textContent = id === "days" ? String(value).padStart(3, "0") : String(value).padStart(2, "0");
  });
}
updateCountdown();
window.setInterval(updateCountdown, 1000);

// Scroll reveal using Intersection Observer
let revealObserver;
function observeRevealElements() {
  const elements = document.querySelectorAll(".reveal:not(.visible)");
  if (!("IntersectionObserver" in window)) {
    elements.forEach(element => element.classList.add("visible"));
    return;
  }

  if (revealObserver) revealObserver.disconnect();
  revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  elements.forEach(element => revealObserver.observe(element));
}

// Falling petals and small sparkles
function createPetals(amount = 10) {
  const symbols = ["✿", "❀", "❁", "·"];
  for (let i = 0; i < amount; i++) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.fontSize = `${10 + Math.random() * 16}px`;
    petal.style.animationDuration = `${5 + Math.random() * 7}s`;
    petal.style.animationDelay = `${Math.random() * 2}s`;
    petalLayer.appendChild(petal);
    window.setTimeout(() => petal.remove(), 15000);
  }
}
function createSparkles(amount = 8) {
  for (let i = 0; i < amount; i++) {
    const sparkle = document.createElement("span");
    sparkle.className = "sparkle";
    sparkle.style.left = `${10 + Math.random() * 80}%`;
    sparkle.style.top = `${10 + Math.random() * 80}%`;
    sparkle.style.animationDelay = `${Math.random() * .8}s`;
    sparkleLayer.appendChild(sparkle);
    window.setTimeout(() => sparkle.remove(), 2500);
  }
}
window.setInterval(() => {
  if (!document.hidden && !invitation.classList.contains("hidden")) {
    createPetals(2);
    createSparkles(2);
  }
}, 4200);

// Optional background music: add your own licensed MP3 URL in index.html.
const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
musicToggle.addEventListener("click", async () => {
  if (!music.querySelector("source")?.getAttribute("src")) {
    alert("Add your own licensed MP3 file in index.html to enable background music.");
    return;
  }
  try {
    if (music.paused) {
      await music.play();
      musicToggle.classList.add("playing");
      musicToggle.setAttribute("aria-label", "Pause background music");
    } else {
      music.pause();
      musicToggle.classList.remove("playing");
      musicToggle.setAttribute("aria-label", "Play background music");
    }
  } catch (error) {
    console.error("Audio could not be played:", error);
  }
});

// Gallery lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");

document.querySelectorAll(".gallery-image").forEach(button => {
  button.addEventListener("click", () => {
    lightboxImage.src = button.dataset.full;
    lightbox.classList.remove("hidden");
    lightboxClose.focus();
  });
});
function closeLightbox() {
  lightbox.classList.add("hidden");
  lightboxImage.src = "";
}
lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", event => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeLightbox();
});

// RSVP demonstration form.
// This does not send data to an email or database until a backend/form service is connected.
const rsvpForm = document.getElementById("rsvpForm");
const rsvpSuccess = document.getElementById("rsvpSuccess");
rsvpForm.addEventListener("submit", event => {
  event.preventDefault();
  if (!rsvpForm.reportValidity()) return;
  rsvpForm.classList.add("hidden");
  rsvpSuccess.classList.remove("hidden");
  createSparkles(18);
});

// Google Calendar link
const startDate = new Date(wedding.date);
const endDate = new Date(startDate.getTime() + 4 * 60 * 60 * 1000);
function toCalendarDate(date) {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}
const calendarUrl = new URL("https://calendar.google.com/calendar/render");
calendarUrl.searchParams.set("action", "TEMPLATE");
calendarUrl.searchParams.set("text", `${wedding.groom} & ${wedding.bride} — Wedding Celebration`);
calendarUrl.searchParams.set("dates", `${toCalendarDate(startDate)}/${toCalendarDate(endDate)}`);
calendarUrl.searchParams.set("details", "We would love to celebrate this special day with you!");
calendarUrl.searchParams.set("location", `${wedding.venue}, ${wedding.location}`);
document.getElementById("calendarLink").href = calendarUrl.toString();

// Share invitation
document.getElementById("shareButton").addEventListener("click", async () => {
  const shareData = {
    title: `${wedding.groom} & ${wedding.bride} — Wedding Invitation`,
    text: `Join us on ${wedding.dateLabel} to celebrate our wedding!`,
    url: window.location.href
  };
  try {
    if (navigator.share) {
      await navigator.share(shareData);
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(window.location.href);
      alert("Invitation link copied. You can now share it with your guests!");
    } else {
      prompt("Copy and share this invitation link:", window.location.href);
    }
  } catch (error) {
    if (error.name !== "AbortError") console.error("Sharing failed:", error);
  }
});

// Start reveal observer for browsers that display the page without opening the envelope.
observeRevealElements();
