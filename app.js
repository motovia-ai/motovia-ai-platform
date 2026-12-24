// MOTOVIA AI demo frontend — classic script for broader Android browser compatibility.
(() => {
  const input = document.getElementById("mediaInput");
  const preview = document.getElementById("preview");
  const status = document.getElementById("status");
  const jobInfo = document.getElementById("jobInfo");
  const styleSelect = document.getElementById("styleSelect");
  const prepareBtn = document.getElementById("prepareBtn");
  const mediaDetails = document.getElementById("mediaDetails");
  const fileName = document.getElementById("fileName");
  const fileMeta = document.getElementById("fileMeta");
  const removeBtn = document.getElementById("removeMedia");
  let currentUrl = null;
  let selectedFile = null;
  let isRunning = false;

  function setStatus(message) { status.textContent = message; }
  function resetPrepareLabel() { prepareBtn.innerHTML = 'Prepare my concept <span>→</span>'; }
  function formatBytes(bytes) {
    if (bytes < 1024 * 1024) return Math.max(1, Math.round(bytes / 1024)) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  }
  function clearMedia(message = "Media removed. Choose another file whenever you're ready.") {
    if (currentUrl) URL.revokeObjectURL(currentUrl);
    currentUrl = null;
    selectedFile = null;
    input.value = "";
    mediaDetails.hidden = true;
    resetPrepareLabel();
    preview.innerHTML = '<div class="preview-placeholder"><span>✧</span><p>Your selected media will appear here</p></div>';
    setStatus(message);
    jobInfo.textContent = "";
    jobInfo.hidden = true;
  }
  function showMedia(file) {
    if (currentUrl) URL.revokeObjectURL(currentUrl);
    currentUrl = URL.createObjectURL(file);
    selectedFile = file;
    resetPrepareLabel();
    preview.replaceChildren();
    const isVideo = file.type.startsWith("video/");
    const media = document.createElement(isVideo ? "video" : "img");
    media.src = currentUrl;
    media.alt = "Local preview of selected vehicle media";
    if (isVideo) { media.controls = true; media.muted = true; media.playsInline = true; }
    preview.appendChild(media);
    fileName.textContent = file.name;
    fileMeta.textContent = (isVideo ? "Video" : "Image") + " · " + formatBytes(file.size) + " · Stored only on this device";
    mediaDetails.hidden = false;
    setStatus("Media ready. Choose a scene and prepare the demo concept.");
    jobInfo.textContent = "";
    jobInfo.hidden = true;
  }

  // File selection is activated by native label-for association for Android compatibility.
  input.addEventListener("change", () => {
    const file = input.files && input.files[0];
    if (!file) return;
    const allowed = ["image/jpeg", "image/png", "image/webp", "video/mp4", "video/quicktime", "video/webm"];
    if (!allowed.includes(file.type)) {
      input.value = "";
      setStatus("Unsupported file type. Choose JPG, PNG, WEBP, MP4, MOV, or WEBM.");
      return;
    }
    if (file.size > 100 * 1024 * 1024) {
      input.value = "";
      setStatus("File is larger than 100 MB. Choose a smaller file.");
      return;
    }
    showMedia(file);
  });
  removeBtn.addEventListener("click", () => clearMedia());

  // Local-only mock job lifecycle. No network request, upload, or AI provider call.
  function createDemoJob() {
    return {
      id: "demo-" + (window.crypto && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2, 8)),
      state: "queued",
      scene: styleSelect.value,
      format: document.getElementById("formatSelect").value,
      createdAt: new Date().toISOString(),
      output: null
    };
  }

  async function runDemoJob(job) {
    const stages = [
      { state: "queued", message: "Demo job queued…", delay: 650 },
      { state: "processing", message: "Simulating the creative workflow…", delay: 1200 },
      { state: "complete", message: "Demo simulation complete. No AI video was generated.", delay: 850 }
    ];
    for (const stage of stages) {
      await new Promise(resolve => window.setTimeout(resolve, stage.delay));
      job.state = stage.state;
      setStatus(stage.message);
      jobInfo.textContent = "DEMO JOB ID  ·  " + job.id + "  ·  " + job.state.toUpperCase();
      jobInfo.hidden = false;
    }
    return job;
  }

  prepareBtn.addEventListener("click", async () => {
    if (!selectedFile) { setStatus("Please choose a vehicle photo or video first."); return; }
    if (isRunning) return;
    isRunning = true;
    prepareBtn.disabled = true;
    prepareBtn.setAttribute("aria-busy", "true");
    prepareBtn.innerHTML = 'Preparing demo… <span>⟳</span>';
    try {
      const job = createDemoJob();
      await runDemoJob(job);
      prepareBtn.innerHTML = 'Run demo again <span>↻</span>';
    } catch (error) {
      setStatus("Demo could not be completed. Please try again. No media was uploaded.");
      resetPrepareLabel();
    } finally {
      isRunning = false;
      prepareBtn.disabled = false;
      prepareBtn.removeAttribute("aria-busy");
    }
  });

  document.querySelectorAll(".scene-card").forEach(card => {
    card.addEventListener("click", () => {
      styleSelect.value = card.dataset.style;
      resetPrepareLabel();
      document.getElementById("studio").scrollIntoView({ behavior: "smooth" });
      setStatus("Scene selected: " + styleSelect.value + ". Add your media to run the demo simulation.");
    });
  });
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  document.querySelectorAll("#nav a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }));
  window.addEventListener("beforeunload", () => { if (currentUrl) URL.revokeObjectURL(currentUrl); });
})();