// Simple helper to select elements
const $ = (selector) => document.querySelector(selector);

// Relationship descriptions for each FLAMES result
const RESULT_TEXT = {
  Love: {
    title: "Love 💖",
    message:
      "There is a strong romantic spark between you two. Hold on to this feeling and nurture it with care.",
    img: "/static/assets/rose.png",
  },
  Enemies: {
    title: "Enemies ⚡",
    message:
      "The chemistry is chaotic and fiery. Maybe it is time to keep a safe distance or turn the drama into laughter.",
    img: "/static/assets/broken-heart.png",
  },
  Friends: {
    title: "Friends 🤝",
    message:
      "You share a warm and cheerful connection. A bond filled with shared jokes, secrets, and support.",
    img: "/static/assets/friends.png",
  },
  Affection: {
    title: "Affection 💗",
    message:
      "Soft, caring feelings are blooming here. Gentle, cute, and full of sweet little moments.",
    img: "/static/assets/affection.png",
  },
  Marriage: {
    title: "Marriage 💍",
    message:
      "A beautiful long-term bond is written in the stars. Trust, understanding, and a shared future shine here.",
    img: "/static/assets/wedding.png",
  },
  Siblings: {
    title: "Siblings 🧡",
    message:
      "A love that feels like home. Playful fights, deep care, and a lifetime of being there for each other.",
    img: "/static/assets/siblings.png",
  },
};

// Create a few floating hearts / confetti pieces when result appears
function spawnBurstEffect() {
  const fxLayer = $("#fx-layer");
  if (!fxLayer) return;

  const rect = fxLayer.getBoundingClientRect();
  const centerX = rect.width / 2;
  const centerY = rect.height / 3;

  const total = 22;
  for (let i = 0; i < total; i++) {
    const isHeart = Math.random() > 0.4;
    const el = document.createElement("div");
    el.className = isHeart ? "fx-heart" : "fx-confetti";

    // Random direction
    const angle = (Math.PI * 2 * i) / total;
    const distance = 80 + Math.random() * 80;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance;

    el.style.left = `${centerX}px`;
    el.style.top = `${centerY}px`;
    el.style.setProperty("--dx", `${dx}px`);
    el.style.setProperty("--dy", `${dy}px`);

    fxLayer.appendChild(el);

    el.addEventListener(
      "animationend",
      () => {
        el.remove();
      },
      { once: true }
    );
  }
}

// Build extra visuals depending on result
function buildResultExtras(result) {
  const extra = $("#result-extra");
  if (!extra) return;
  extra.innerHTML = "";

  switch (result) {
    case "Love": {
      const petalsWrapper = document.createElement("div");
      petalsWrapper.className = "rose-petals";
      for (let i = 0; i < 7; i++) {
        const petal = document.createElement("div");
        petal.className = "rose-petal";
        petal.style.left = `${10 + i * 12}%`;
        petal.style.animationDelay = `${Math.random() * 2}s`;
        petalsWrapper.appendChild(petal);
      }
      const tag = document.createElement("div");
      tag.className = "tag-pill";
      tag.innerHTML = '<span class="emoji">🌹</span><span>Soft glowing love</span>';
      extra.appendChild(tag);
      extra.appendChild(petalsWrapper);
      break;
    }
    case "Enemies": {
      const lightning = document.createElement("div");
      lightning.className = "lightning-bolt";
      const tag = document.createElement("div");
      tag.className = "tag-pill";
      tag.innerHTML = '<span class="emoji">⚡</span><span>Dramatic tension</span>';
      extra.appendChild(tag);
      extra.appendChild(lightning);
      break;
    }
    case "Friends": {
      const tag = document.createElement("div");
      tag.className = "tag-pill";
      tag.innerHTML =
        '<span class="emoji">😊</span><span>Happy, supportive connection</span>';
      const row = document.createElement("div");
      row.className = "friend-icon-row";
      ["😄", "🤗", "😎"].forEach((icon) => {
        const el = document.createElement("div");
        el.className = "friend-icon";
        el.textContent = icon;
        row.appendChild(el);
      });
      extra.appendChild(tag);
      extra.appendChild(row);
      break;
    }
    case "Affection": {
      const tag = document.createElement("div");
      tag.className = "tag-pill";
      tag.innerHTML =
        '<span class="emoji">🧸</span><span>Warm cuddly feelings</span>';
      const row = document.createElement("div");
      row.className = "affection-hearts";
      for (let i = 0; i < 3; i++) {
        const h = document.createElement("div");
        h.className = "affection-heart";
        row.appendChild(h);
      }
      extra.appendChild(tag);
      extra.appendChild(row);
      break;
    }
    case "Marriage": {
      const tag = document.createElement("div");
      tag.className = "tag-pill";
      tag.innerHTML =
        '<span class="emoji">👰</span><span>Union and commitment</span>';
      const row = document.createElement("div");
      row.className = "ring-row";
      const ring = document.createElement("div");
      ring.className = "ring";
      const label = document.createElement("span");
      label.textContent = "Golden bond";
      row.appendChild(ring);
      row.appendChild(label);
      extra.appendChild(tag);
      extra.appendChild(row);
      break;
    }
    case "Siblings": {
      const tag = document.createElement("div");
      tag.className = "tag-pill";
      tag.innerHTML =
        '<span class="emoji">👨‍👧</span><span>Family-style connection</span>';
      const row = document.createElement("div");
      row.className = "siblings-row";
      const b = document.createElement("div");
      b.className = "sibling-icon";
      b.textContent = "B";
      const g = document.createElement("div");
      g.className = "sibling-icon";
      g.textContent = "G";
      row.appendChild(b);
      row.appendChild(g);
      extra.appendChild(tag);
      extra.appendChild(row);
      break;
    }
    default:
      break;
  }
}

// Switch the frame style based on the result
function applyResultFrameClass(result) {
  const frame = $("#result-frame");
  if (!frame) return;

  frame.classList.remove(
    "result-love",
    "result-enemies",
    "result-friends",
    "result-affection",
    "result-marriage",
    "result-siblings"
  );

  switch (result) {
    case "Love":
      frame.classList.add("result-love");
      break;
    case "Enemies":
      frame.classList.add("result-enemies");
      break;
    case "Friends":
      frame.classList.add("result-friends");
      break;
    case "Affection":
      frame.classList.add("result-affection");
      break;
    case "Marriage":
      frame.classList.add("result-marriage");
      break;
    case "Siblings":
      frame.classList.add("result-siblings");
      break;
  }
}

// Control romantic music only for "Love"
function handleMusic(result) {
  const audio = $("#love-music");
  if (!audio) return;

  if (result === "Love") {
    audio
      .play()
      .catch(() => {
        // Some browsers block autoplay; it's fine if play fails silently
      });
  } else {
    audio.pause();
    audio.currentTime = 0;
  }
}

// Show the result section with animation
function showResult(result) {
  const meta = RESULT_TEXT[result];
  const resultSection = $("#result-section");
  const titleEl = $("#result-title");
  const msgEl = $("#result-message");
  const imgEl = $("#result-image");

  if (!meta || !resultSection || !titleEl || !msgEl || !imgEl) return;

  titleEl.textContent = meta.title;
  msgEl.textContent = meta.message;
  imgEl.src = meta.img;
  imgEl.alt = result + " illustration";
  imgEl.classList.remove("hidden");

  applyResultFrameClass(result);
  buildResultExtras(result);
  handleMusic(result);
  spawnBurstEffect();

  resultSection.classList.remove("hidden");
  resultSection.style.animation = "fadeInUpSoft 0.5s ease-out";
}

// Basic input validation on the frontend
function validateNames(name1, name2) {
  if (!name1 || !name2) {
    return "Please enter both names.";
  }
  if (name1.length > 100 || name2.length > 100) {
    return "Names should be 100 characters or less.";
  }
  return "";
}

document.addEventListener("DOMContentLoaded", () => {
  const startScreen = $("#start-screen");
  const formScreen = $("#form-screen");
  const getStartedBtn = $("#get-started-btn");
  const form = $("#flames-form");
  const errorText = $("#error-text");

  if (getStartedBtn && startScreen && formScreen) {
    getStartedBtn.addEventListener("click", () => {
      startScreen.classList.add("hidden");
      formScreen.classList.remove("hidden");
      formScreen.style.animation = "fadeInUpSoft 0.45s ease-out";
      $("#name1")?.focus();
    });
  }

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (errorText) errorText.textContent = "";

      const name1 = $("#name1")?.value.trim();
      const name2 = $("#name2")?.value.trim();

      const validationError = validateNames(name1, name2);
      if (validationError) {
        if (errorText) errorText.textContent = validationError;
        return;
      }

      try {
        const res = await fetch("/flames", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ name1, name2 }),
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || "Unable to calculate relationship.");
        }

        if (!data.result || !RESULT_TEXT[data.result]) {
          throw new Error("Unexpected result from server.");
        }

        showResult(data.result);
      } catch (err) {
        if (errorText) {
          errorText.textContent =
            err instanceof Error ? err.message : "Something went wrong.";
        }
      }
    });
  }
});

