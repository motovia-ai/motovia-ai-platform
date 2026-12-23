import { simulateRender } from "./mock-render.js";

const input = document.getElementById("mediaInput");
const preview = document.getElementById("preview");
const status = document.getElementById("status");
const styleSelect = document.getElementById("styleSelect");
const prepareBtn = document.getElementById("prepareBtn");
let currentUrl = null;
let isRunning = false;

function setStatus(message) { status.textContent = message; }

input.addEventListener("change", () => {
  const file = input.files && input.files[0];
  if (!file) return;
  const allowed = ["image/jpeg", "image/png", "image/webp", "video/mp4", "video/quicktime", "video/webm"];
  if (!allowed.includes(file.type)) {
    input.value = "";
    setStatus("Unsupported file type. Please choose JPG, PNG, WEBP, MP4, MOV, or WEBM.");
    return;
  }
  if (file.size > 100 * 1024 * 1024) {
    input.value = "";
    setStatus("This demo supports files up to 100 MB. Please choose a smaller file.");
    return;
  }
  if (currentUrl) URL.revokeObjectURL(currentUrl);
  currentUrl = URL.createObjectURL(file);
  preview.replaceChildren();
  const isVideo = file.type.startsWith("video/");
  const media = document.createElement(isVideo ? "video" : "img");
  media.src = currentUrl;
  media.alt = "Local preview of selected vehicle media";
  if (isVideo) { media.controls = true; media.muted = true; media.playsInline = true; }
  preview.appendChild(media);
  setStatus("Selected: " + file.name + " · Preview stays on this device.");
});

prepareBtn.addEventListener("click", async () => {
  const file = input.files && input.files[0];
  if (!file) { setStatus("Please select a vehicle photo or video first."); input.focus(); return; }
  if (isRunning) return;
  isRunning = true;
  prepareBtn.disabled = true;
  prepareBtn.setAttribute("aria-busy", "true");
  try {
    await simulateRender({
      scene: styleSelect.value,
      format: document.getElementById("formatSelect").value,
      onStage: (stage) => setStatus(stage.message)
    });
  } finally {
    isRunning = false;
    prepareBtn.disabled = false;
    prepareBtn.removeAttribute("aria-busy");
  }
});

document.querySelectorAll(".scene-card").forEach((card) => {
  card.addEventListener("click", () => {
    const selectedStyle = card.dataset.style;
    styleSelect.value = selectedStyle;
    document.getElementById("studio").scrollIntoView({ behavior: "smooth" });
    setStatus("Scene selected: " + selectedStyle + ". Add your media to run the demo simulation.");
  });
});

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
document.querySelectorAll("#nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});
window.addEventListener("beforeunload", () => { if (currentUrl) URL.revokeObjectURL(currentUrl); });
