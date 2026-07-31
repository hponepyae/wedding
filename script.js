const screens = {
  landing: document.getElementById("landingScreen"),
  proposal: document.getElementById("proposalScreen"),
  selection: document.getElementById("selectionScreen"),
  loading: document.getElementById("loadingScreen"),
  final: document.getElementById("finalScreen"),
};

const appShell = document.getElementById("app");
const openProposal = document.getElementById("openProposal");
const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const selectionStep = document.getElementById("selectionStep");
const selectionTitle = document.getElementById("selectionTitle");
const selectionHint = document.getElementById("selectionHint");
const selectionGrid = document.getElementById("selectionGrid");
const selectionDots = document.getElementById("selectionDots");
const continueButton = document.getElementById("continueButton");
const heartField = document.getElementById("heartField");
const finalDate = document.getElementById("finalDate");
const finalVenue = document.getElementById("finalVenue");
const downloadButton = document.getElementById("downloadButton");
const invitationCard = document.getElementById("invitationCard");
const petalLayer = document.getElementById("petalLayer");

const state = {
  currentStep: 0,
  choices: {},
  noOffset: { x: 0, y: 0 },
  heartTimer: null,
};

function createPetals() {
  if (
    !petalLayer ||
    !appShell.classList.contains("final-mode") ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const petalCount = window.matchMedia("(max-width: 760px)").matches ? 16 : 26;
  petalLayer.innerHTML = "";

  for (let index = 0; index < petalCount; index += 1) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.style.setProperty("--left", `${Math.random() * 100}vw`);
    petal.style.setProperty("--size", `${12 + Math.random() * 16}px`);
    petal.style.setProperty("--drift", `${-80 + Math.random() * 160}px`);
    petal.style.setProperty("--duration", `${18 + Math.random() * 16}s`);
    petal.style.setProperty("--delay", `${Math.random() * -32}s`);
    petal.style.setProperty("--opacity", `${0.38 + Math.random() * 0.32}`);
    petalLayer.appendChild(petal);
  }
}

function setPetalsEnabled(enabled) {
  appShell.classList.toggle("final-mode", enabled);
  if (enabled) {
    createPetals();
    return;
  }

  if (petalLayer) {
    petalLayer.innerHTML = "";
  }
}

const optionSets = [
  {
    key: "date",
    title: "Choose Our Wedding Date",
    hint: "Pick the day you want our forever celebration to begin.",
    options: [
      { title: "September 20, 2026", subtitle: "A soft Sunday promise", day: "20", month: "Sep" },
      { title: "October 18, 2026", subtitle: "Golden season, warm hearts", day: "18", month: "Oct" },
      { title: "November 22, 2026", subtitle: "A graceful winter doorway", day: "22", month: "Nov" },
      { title: "December 12, 2026", subtitle: "A sparkling end-of-year vow", day: "12", month: "Dec" },
    ],
  },
  {
    key: "food",
    title: "Choose Our Celebration Feast",
    hint: "Something delicious for the table where everyone smiles.",
    options: [
      {
        title: "Rosemary Steak Dinner",
        subtitle: "Elegant plated western course",
        image: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=900&q=80",
      },
      {
        title: "Dan Pauk / Biryani",
        subtitle: "Fragrant rice and celebration spice",
        image: "image/dan pauk.jpg",
      },
      {
        title: "Myanmar Wedding Curry",
        subtitle: "Warm family-style comfort",
        image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=80",
      },
      {
        title: "Chicken Dish",
        subtitle: "Tender, savory wedding favorite",
        image: "image/chicken.jpg",
      },
    ],
  },
  {
    key: "venue",
    title: "Choose Our Wedding Venue",
    hint: "The place where our vows become a memory everyone can feel.",
    options: [
      {
        title: "Monastery",
        subtitle: "Peaceful, sacred, traditional",
        image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=900&q=80",
      },
      {
        title: "Church",
        subtitle: "Timeless arches and soft light",
        image: "https://images.unsplash.com/photo-1519491050282-cf00c82424b4?auto=format&fit=crop&w=900&q=80",
      },
      {
        title: "Beach",
        subtitle: "Sea breeze and sunset vows",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
      },
      {
        title: "Luxury Hotel",
        subtitle: "Grand ballroom celebration",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
      },
    ],
  },
  {
    key: "dress",
    title: "Choose Your Wedding Dress",
    hint: "Four elegant silhouettes for your main-character walk.",
    options: [
      {
        title: "Classic Lace Gown",
        subtitle: "Romantic lace with a soft train",
        image: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=900&q=80",
      },
      {
        title: "Pearl Satin Dress",
        subtitle: "Clean, luminous, graceful",
        image: "https://images.unsplash.com/photo-1525258946800-98cfd641d0de?auto=format&fit=crop&w=900&q=80",
      },
      {
        title: "Floral Tulle Dress",
        subtitle: "Airy garden ceremony mood",
        image: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=900&q=80",
      },
      {
        title: "Elegant Bridal Gown",
        subtitle: "Soft veil and feminine detail",
        image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=80",
      },
    ],
  },
  {
    key: "ring",
    title: "Choose Our Wedding Rings",
    hint: "The tiny circle that quietly says everything.",
    options: [
      {
        title: "Rose Gold Pair",
        subtitle: "Warm and modern",
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80",
      },
      {
        title: "Diamond Halo Ring",
        subtitle: "Sparkling with delicate detail",
        image: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=900&q=80",
      },
      {
        title: "Classic Gold Bands",
        subtitle: "Simple, timeless, forever",
        image: "https://images.unsplash.com/photo-1589674781759-c21c37956a44?auto=format&fit=crop&w=900&q=80",
      },
      {
        title: "Vintage Solitaire",
        subtitle: "Elegant heirloom feeling",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80",
      },
    ],
  },
];

function showScreen(name) {
  const isFinalScreen = name === "final";
  if (!isFinalScreen) {
    setPetalsEnabled(false);
  }

  Object.values(screens).forEach((screen) => screen.classList.remove("active"));
  window.setTimeout(() => {
    screens[name].classList.add("active");
    if (isFinalScreen) {
      setPetalsEnabled(true);
    }
  }, 80);
}

function refreshIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function renderSelection() {
  const step = optionSets[state.currentStep];
  const selected = state.choices[step.key];
  selectionStep.textContent = `Step ${state.currentStep + 1} of ${optionSets.length}`;
  selectionTitle.textContent = step.title;
  selectionHint.textContent = step.hint;
  continueButton.disabled = !selected;
  continueButton.querySelector("span").textContent =
    state.currentStep === optionSets.length - 1 ? "Create Invitation" : "Continue";

  selectionDots.innerHTML = optionSets
    .map((_, index) => `<span class="${index === state.currentStep ? "active" : ""}"></span>`)
    .join("");

  selectionGrid.innerHTML = step.options
    .map((option, index) => createOptionCard(option, index, selected?.title === option.title))
    .join("");

  selectionGrid.querySelectorAll(".option-card").forEach((card) => {
    card.addEventListener("click", () => selectOption(Number(card.dataset.index)));
  });
}

function createOptionCard(option, index, isSelected) {
  const delay = `style="animation-delay:${index * 80}ms"`;
  const selectedClass = isSelected ? " selected" : "";

  if (option.day) {
    return `
      <button class="option-card${selectedClass}" type="button" data-index="${index}" ${delay}>
        <div class="date-tile">
          <div>
            <span>${option.day}</span>
            <small>${option.month}</small>
          </div>
        </div>
        <div class="option-body">
          <strong>${option.title}</strong>
          <span>${option.subtitle}</span>
        </div>
      </button>
    `;
  }

  return `
    <button class="option-card${selectedClass}" type="button" data-index="${index}" ${delay}>
      <img src="${option.image}" alt="${option.title}" loading="lazy" />
      <div class="option-body">
        <strong>${option.title}</strong>
        <span>${option.subtitle}</span>
      </div>
    </button>
  `;
}

function selectOption(index) {
  const step = optionSets[state.currentStep];
  state.choices[step.key] = step.options[index];
  continueButton.disabled = false;
  selectionGrid.querySelectorAll(".option-card").forEach((card) => {
    card.classList.toggle("selected", Number(card.dataset.index) === index);
  });
}

function continueSelection() {
  if (!state.choices[optionSets[state.currentStep].key]) return;

  if (state.currentStep < optionSets.length - 1) {
    state.currentStep += 1;
    selectionGrid.style.opacity = "0";
    selectionGrid.style.transform = "translateX(16px)";
    window.setTimeout(() => {
      renderSelection();
      selectionGrid.style.opacity = "1";
      selectionGrid.style.transform = "translateX(0)";
    }, 230);
    return;
  }

  beginLoading();
}

function beginLoading() {
  showScreen("loading");
  spawnHearts();
  window.setTimeout(() => {
    window.clearInterval(state.heartTimer);
    heartField.innerHTML = "";
    fillInvitation();
    showScreen("final");
  }, 4200);
}

function spawnHearts() {
  heartField.innerHTML = "";
  state.heartTimer = window.setInterval(() => {
    for (let i = 0; i < 8; i += 1) {
      heartField.appendChild(createHeart());
    }
  }, 190);
}

function createHeart() {
  const heart = document.createElement("span");
  const edge = Math.floor(Math.random() * 4);
  const size = Math.round(14 + Math.random() * 24);
  const x = Math.round(Math.random() * window.innerWidth);
  const y = Math.round(Math.random() * window.innerHeight);

  heart.className = "falling-heart";
  heart.style.setProperty("--size", `${size}px`);
  heart.style.setProperty("--duration", `${1.6 + Math.random() * 1.4}s`);
  heart.style.setProperty("--origin-x", `${x}px`);
  heart.style.setProperty("--origin-y", `${y}px`);
  heart.style.left = `${x}px`;
  heart.style.top = `${y}px`;

  const starts = [
    ["0px", "-120vh"],
    ["0px", "120vh"],
    ["-120vw", "0px"],
    ["120vw", "0px"],
  ];
  heart.style.setProperty("--start-x", starts[edge][0]);
  heart.style.setProperty("--start-y", starts[edge][1]);

  heart.addEventListener("animationend", () => heart.remove());
  return heart;
}

function fillInvitation() {
  finalDate.textContent = state.choices.date?.title || "October 18, 2026";
  finalVenue.textContent = state.choices.venue?.title || "Luxury Hotel";
}

function moveNoButtonAway(event) {
  if (window.matchMedia("(pointer: coarse)").matches || !screens.proposal.classList.contains("active")) {
    return;
  }

  const rect = noButton.getBoundingClientRect();
  const cardRect = noButton.closest(".proposal-card").getBoundingClientRect();
  const bounds = {
    left: Math.max(cardRect.left, 0) + 8,
    top: Math.max(cardRect.top, 0) + 8,
    right: Math.min(cardRect.right, window.innerWidth) - 8,
    bottom: Math.min(cardRect.bottom, window.innerHeight) - 8,
  };
  const baseLeft = rect.left - state.noOffset.x;
  const baseTop = rect.top - state.noOffset.y;
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const dx = event.clientX - centerX;
  const dy = event.clientY - centerY;
  const distance = Math.hypot(dx, dy);

  if (distance > 130) return;

  const fleeDistance = 75;
  const nextOffset = { ...state.noOffset };
  if (Math.abs(dx) > Math.abs(dy)) {
    nextOffset.x += dx > 0 ? -fleeDistance : fleeDistance;
  } else {
    nextOffset.y += dy > 0 ? -fleeDistance : fleeDistance;
  }

  const minX = bounds.left - baseLeft;
  const maxX = bounds.right - rect.width - baseLeft;
  const minY = bounds.top - baseTop;
  const maxY = bounds.bottom - rect.height - baseTop;
  state.noOffset.x = clamp(nextOffset.x, minX, maxX);
  state.noOffset.y = clamp(nextOffset.y, minY, maxY);
  noButton.style.transform = `translate(${state.noOffset.x}px, ${state.noOffset.y}px)`;
}

function clamp(value, min, max) {
  if (min > max) {
    return (min + max) / 2;
  }

  return Math.min(Math.max(value, min), max);
}

function mobileNoEscape() {
  if (!window.matchMedia("(pointer: coarse)").matches || noButton.classList.contains("is-flying")) {
    return;
  }

  noButton.append(createWing("left"), createWing("right"));
  noButton.classList.add("is-flying");
  window.setTimeout(() => {
    noButton.classList.remove("is-flying");
    noButton.querySelectorAll(".wing").forEach((wing) => wing.remove());
  }, 3400);
}

function createWing(side) {
  const wing = document.createElement("span");
  wing.className = `wing ${side}`;
  wing.innerHTML = `
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path fill="currentColor" d="M8 34c14-20 28-27 48-25-10 6-15 15-15 27 0 6-5 11-12 11-8 0-14-5-21-13Z"/>
      <path fill="rgba(217,92,131,.72)" d="M15 35c9-9 17-14 29-17-7 7-10 15-9 25-6 1-12-2-20-8Z"/>
    </svg>
  `;
  return wing;
}

async function downloadInvitation() {
  const previousText = downloadButton.querySelector("span").textContent;
  downloadButton.classList.add("is-busy");
  downloadButton.querySelector("span").textContent = "Creating PNG";

  try {
    const canvas = await window.html2canvas(invitationCard, {
      backgroundColor: "#ffffff",
      scale: Math.max(3, window.devicePixelRatio || 1),
      useCORS: true,
    });
    const link = document.createElement("a");
    link.download = "hpone-wai-wedding-invitation.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  } catch (error) {
    console.error(error);
    downloadButton.querySelector("span").textContent = "Try Again";
    window.setTimeout(() => {
      downloadButton.querySelector("span").textContent = previousText;
      downloadButton.classList.remove("is-busy");
    }, 1600);
    return;
  }

  downloadButton.querySelector("span").textContent = previousText;
  downloadButton.classList.remove("is-busy");
}

openProposal.addEventListener("click", () => showScreen("proposal"));
yesButton.addEventListener("click", () => {
  state.currentStep = 0;
  renderSelection();
  showScreen("selection");
});
continueButton.addEventListener("click", continueSelection);
document.addEventListener("mousemove", moveNoButtonAway);
noButton.addEventListener("mouseenter", moveNoButtonAway);
noButton.addEventListener("click", mobileNoEscape);
downloadButton.addEventListener("click", downloadInvitation);
window.addEventListener("resize", () => {
  if (appShell.classList.contains("final-mode")) {
    createPetals();
  }
});

setPetalsEnabled(false);
refreshIcons();
