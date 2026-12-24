// MOTOVIA AI demo frontend — classic script for broader Android browser compatibility.
(() => {
  const input = document.getElementById("mediaInput");
  const preview = document.getElementById("preview");
  const status = document.getElementById("status");
  const jobInfo = document.getElementById("jobInfo");
  const historyList = document.getElementById("jobHistoryList");
  const historyCount = document.getElementById("historyCount");
  const clearHistoryBtn = document.getElementById("clearJobHistory");
  const historySearch = document.getElementById("historySearch");
  const historyStatus = document.getElementById("historyStatus");
  const historySort = document.getElementById("historySort");
  const historyResults = document.getElementById("historyResults");
  const HISTORY_KEY = "motovia_demo_job_history_v1";
  const PROFILE_KEY = "motovia_demo_profile_v1";
  const settingsForm = document.getElementById("settingsForm");
  const displayNameInput = document.getElementById("displayName");
  const preferredLanguage = document.getElementById("preferredLanguage");
  const appearanceSelect = document.getElementById("appearance");
  const settingsStatus = document.getElementById("settingsStatus");
  const accountGreeting = document.getElementById("accountGreeting");
  const accountAvatar = document.getElementById("accountAvatar");
  const signOutDemo = document.getElementById("signOutDemo");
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
  function readJobHistory() {
    try {
      const saved = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch (error) { return []; }
  }

  function readDemoProfile() {
    try { return JSON.parse(localStorage.getItem(PROFILE_KEY) || "{}") || {}; }
    catch (error) { return {}; }
  }
  function applyAppearance(mode) {
    document.body.classList.toggle("light-theme", mode === "light");
  }
  function renderDemoProfile() {
    const profile = readDemoProfile();
    const name = profile.displayName || "MOTOVIA Creator";
    displayNameInput.value = profile.displayName || "";
    preferredLanguage.value = profile.language || "en";
    appearanceSelect.value = profile.appearance || "dark";
    accountGreeting.textContent = name;
    accountAvatar.textContent = (name.trim().charAt(0) || "M").toUpperCase();
    applyAppearance(profile.appearance || "dark");
  }
  settingsForm.addEventListener("submit", event => {
    event.preventDefault();
    const profile = {
      displayName: displayNameInput.value.trim().slice(0,32),
      language: preferredLanguage.value,
      appearance: appearanceSelect.value
    };
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
      renderDemoProfile();
      settingsStatus.textContent = "Preferences saved on this device.";
    } catch (error) {
      settingsStatus.textContent = "Could not save preferences in this browser.";
    }
  });
  signOutDemo.addEventListener("click", () => {
    try {
      localStorage.removeItem(PROFILE_KEY);
      renderDemoProfile();
      settingsStatus.textContent = "Signed out of the local demo profile. Job history was kept.";
    } catch (error) {
      settingsStatus.textContent = "Could not clear the local demo profile.";
    }
  });
  renderDemoProfile();

  function renderDashboard() {
    const jobs = readJobHistory().slice().sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt));
    document.getElementById("dashTotal").textContent = String(jobs.length);
    document.getElementById("dashCompleted").textContent = String(jobs.filter(job => job.state === "complete").length);
    document.getElementById("dashProcessing").textContent = String(jobs.filter(job => job.state === "processing" || job.state === "queued").length);
    const recent = document.getElementById("dashboardRecent");
    recent.replaceChildren();
    if (!jobs.length) {
      const empty = document.createElement("p");
      empty.className = "dashboard-empty";
      empty.textContent = "No demo activity yet. Complete a simulation to see it here.";
      recent.appendChild(empty);
      return;
    }
    jobs.slice(0,3).forEach(job => {
      const item = document.createElement("article");
      item.className = "dashboard-recent-item";
      const info = document.createElement("div");
      const name = document.createElement("strong");
      name.textContent = job.fileName || "Vehicle media";
      const meta = document.createElement("small");
      meta.textContent = (job.scene || "Scene not set") + " · " + new Date(job.createdAt).toLocaleString();
      info.append(name,meta);
      const state = document.createElement("span");
      state.className = "history-state";
      state.textContent = String(job.state || "unknown").toUpperCase();
      item.append(info,state);
      recent.appendChild(item);
    });
  }
  function renderJobHistory() {
    const allJobs = readJobHistory();
    historyCount.textContent = String(allJobs.length);
    renderDashboard();
    const query = historySearch.value.trim().toLowerCase();
    const wantedStatus = historyStatus.value;
    let jobs = allJobs.filter(job => {
      const matchesQuery = !query || String(job.id || "").toLowerCase().includes(query) || String(job.fileName || "").toLowerCase().includes(query);
      const matchesStatus = wantedStatus === "all" || String(job.state || "").toLowerCase() === wantedStatus;
      return matchesQuery && matchesStatus;
    });
    jobs.sort((a, b) => historySort.value === "oldest" ? new Date(a.createdAt) - new Date(b.createdAt) : new Date(b.createdAt) - new Date(a.createdAt));
    historyList.replaceChildren();
    historyResults.textContent = "Showing " + jobs.length + " of " + allJobs.length + " saved jobs.";
    if (!jobs.length) {
      const empty = document.createElement("p");
      empty.className = "history-empty";
      empty.textContent = "No demo jobs yet. Completed simulations will appear here.";
      historyList.appendChild(empty);
      return;
    }
    jobs.forEach(job => {
      const row = document.createElement("article");
      row.className = "history-item";
      const details = document.createElement("div");
      details.className = "history-main";
      const name = document.createElement("strong");
      name.textContent = job.fileName || "Vehicle media";
      const id = document.createElement("code");
      id.textContent = job.id;
      const meta = document.createElement("small");
      meta.textContent = job.scene + " · " + job.format + " · " + new Date(job.createdAt).toLocaleString();
      details.append(name, id, meta);
      const badge = document.createElement("span");
      badge.className = "history-state";
      badge.textContent = job.state.toUpperCase();
      const viewButton = document.createElement("button");
      viewButton.type = "button";
      viewButton.className = "history-view";
      viewButton.textContent = "View details";
      viewButton.setAttribute("aria-expanded", "false");
      const detailPanel = document.createElement("div");
      detailPanel.className = "history-detail";
      detailPanel.hidden = true;
      const detailRows = [
        ["Job ID", job.id],
        ["Source file", job.fileName || "Vehicle media"],
        ["Scene", job.scene || "Not specified"],
        ["Aspect ratio", job.format || "Not specified"],
        ["Created", new Date(job.createdAt).toLocaleString()],
        ["Status", (job.state || "unknown").toUpperCase()],
        ["Output", "No AI video generated — demo simulation only"]
      ];
      detailRows.forEach(([label, value]) => {
        const line = document.createElement("p");
        const key = document.createElement("strong");
        key.textContent = label;
        const val = document.createElement("span");
        val.textContent = value;
        line.append(key, val);
        detailPanel.appendChild(line);
      });
      viewButton.addEventListener("click", () => {
        const opening = detailPanel.hidden;
        detailPanel.hidden = !opening;
        viewButton.textContent = opening ? "Hide details" : "View details";
        viewButton.setAttribute("aria-expanded", String(opening));
      });
      const deleteButton = document.createElement("button");
      deleteButton.type = "button";
      deleteButton.className = "history-delete";
      deleteButton.textContent = "Delete";
      deleteButton.setAttribute("aria-label", "Delete job " + job.id);
      deleteButton.addEventListener("click", () => {
        const remaining = readJobHistory().filter(item => item.id !== job.id);
        try { localStorage.setItem(HISTORY_KEY, JSON.stringify(remaining)); renderJobHistory(); setStatus("Selected demo job removed from this browser."); }
        catch (error) { setStatus("Could not update browser job history."); }
      });
      const actions = document.createElement("div");
      actions.className = "history-actions";
      actions.append(badge, viewButton, deleteButton);
      row.append(details, actions);
      historyList.append(row, detailPanel);
    });
  }
  function saveCompletedJob(job) {
    const jobs = readJobHistory();
    jobs.unshift({
      id: job.id, state: job.state, scene: job.scene, format: job.format,
      fileName: job.fileName, createdAt: job.createdAt
    });
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(jobs.slice(0, 10)));
      renderJobHistory();
    } catch (error) {
      setStatus("Demo completed, but browser storage is unavailable. Job history was not saved.");
    }
  }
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
  clearHistoryBtn.addEventListener("click", () => {
    try {
      localStorage.removeItem(HISTORY_KEY);
      renderJobHistory();
      setStatus("Demo job history cleared from this browser.");
    } catch (error) { setStatus("Could not clear browser history storage."); }
  });
  [historySearch, historyStatus, historySort].forEach(control => control.addEventListener(control === historySearch ? "input" : "change", renderJobHistory));
  renderJobHistory();

  // Local-only mock job lifecycle. No network request, upload, or AI provider call.
  function createDemoJob() {
    return {
      id: "demo-" + (window.crypto && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2, 8)),
      state: "queued",
      scene: styleSelect.value,
      format: document.getElementById("formatSelect").value,
      createdAt: new Date().toISOString(),
      fileName: selectedFile ? selectedFile.name : "Vehicle media",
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
      saveCompletedJob(job);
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