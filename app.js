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

  // Lightweight English / Indonesian interface translations. All preferences stay local.
  const translations = {
    "Home":"Beranda","Explore":"Jelajahi","How it works":"Cara kerja","Pricing":"Harga","FAQ":"FAQ","Account":"Akun","Sign in":"Masuk","Start creating":"Mulai berkarya","AI-POWERED CINEMATIC CREATION":"KREASI SINEMATIK BERBASIS AI",
    "YOUR RIDE.":"KENDARAANMU.","A WHOLE NEW":"DUNIA BARU","WORLD.":"YANG BERBEDA.","Turn your motorcycle and vehicle visuals into cinematic experiences. Imagine a new scene, choose your style, and bring your vision to life.":"Ubah visual motor dan kendaraanmu menjadi pengalaman sinematik. Bayangkan suasana baru, pilih gayamu, dan wujudkan kreativitasmu.",
    "Explore the studio":"Jelajahi studio","See how it works":"Lihat cara kerjanya","MADE FOR THE LOVE OF THE RIDE":"DIBUAT UNTUK PECINTA BERKENDARA","BUILT FOR YOUR IMAGINATION":"DIBUAT UNTUK IMAJINASIMU","SCROLL TO EXPLORE ↓":"GULIR UNTUK MENJELAJAH ↓",
    "01 / THE EXPERIENCE":"01 / PENGALAMAN","Not just a vehicle.":"Bukan sekadar kendaraan.","A point of view.":"Sebuah sudut pandang.","Every ride has a story. MOTOVIA AI is being built to help you express yours through cinematic environments, bold visual styles, and creative transformations.":"Setiap perjalanan punya cerita. MOTOVIA AI dikembangkan untuk membantumu mengekspresikannya melalui lingkungan sinematik, gaya visual berani, dan transformasi kreatif.",
    "Bring your ride":"Pilih kendaraanmu","Start with a photo or video of your motorcycle or vehicle.":"Mulai dengan foto atau video motor atau kendaraanmu.","Choose your world":"Pilih duniamu","Explore visual directions, environments, and cinematic moods.":"Jelajahi arah visual, lingkungan, dan suasana sinematik.","Create your vision":"Wujudkan visimu","Our planned AI workflow will transform your idea into a shareable visual.":"Alur kerja AI yang direncanakan akan mengubah idemu menjadi visual yang siap dibagikan.",
    "02 / EXPLORE THE POSSIBILITIES":"02 / JELAJAHI KEMUNGKINAN","Where will you":"Ke mana kamu akan","take your ride?":"membawa kendaraanmu?","Five starting points. Countless ways to see the road differently.":"Lima titik awal. Banyak cara untuk melihat jalan dengan cara berbeda.","Futuristic":"Kota","City":"Futuristik","Snow":"Pegunungan","Mountains":"Bersalju","Desert":"Petualangan","Adventure":"Gurun","Neon":"Malam","Night":"Neon","Cinematic":"Jalan","Roads":"Sinematik",
    "03 / YOUR WORKSPACE":"03 / RUANG KERJAMU","Your creative":"Dasbor","dashboard.":"kreatifmu.","Track your demo activity and jump back into the studio.":"Pantau aktivitas demo dan kembali ke studio.","Open AI Video Studio":"Buka Studio Video AI","TOTAL JOBS":"TOTAL JOB","Saved in this browser":"Tersimpan di browser ini","COMPLETED":"SELESAI","Demo simulations":"Simulasi demo","PROCESSING":"DIPROSES","Current saved jobs":"Job tersimpan saat ini","AI CREDITS":"KREDIT AI","Not active":"Belum aktif","Real AI rendering is not connected":"Render AI sesungguhnya belum terhubung","Recent activity":"Aktivitas terbaru","View job history ↓":"Lihat riwayat job ↓","No demo activity yet. Complete a simulation to see it here.":"Belum ada aktivitas demo. Selesaikan simulasi untuk melihatnya di sini.","Dashboard data is stored locally on this device. Demo simulations do not use or consume real AI credits.":"Data dasbor disimpan secara lokal di perangkat ini. Simulasi demo tidak menggunakan kredit AI sungguhan.",
    "04 / DEMO ACCOUNT":"04 / AKUN DEMO","Your account":"Akunmu","preferences.":"dan preferensi.","Personalize this demo on the current device.":"Atur demo ini di perangkat yang sedang digunakan.","LOCAL DEMO PROFILE":"PROFIL DEMO LOKAL","Demo profile · No account authentication":"Profil demo · Tanpa autentikasi akun","Display name":"Nama tampilan","Preferred language":"Bahasa pilihan","English":"Bahasa Inggris","Bahasa Indonesia":"Bahasa Indonesia","Preference only. The demo interface is currently displayed in English.":"Preferensi bahasa untuk antarmuka demo.","Appearance":"Tampilan","Dark":"Gelap","Light":"Terang","Save preferences":"Simpan preferensi","Sign out of demo":"Keluar dari demo","Preferences stay in this browser only.":"Preferensi hanya tersimpan di browser ini.","This is a local demo profile, not a registered account. No password, email, or personal account data is collected. Signing out clears only this demo profile; render job history remains saved.":"Ini adalah profil demo lokal, bukan akun terdaftar. Tidak ada kata sandi, email, atau data akun pribadi yang dikumpulkan. Keluar hanya menghapus profil demo; riwayat job tetap tersimpan.",
    "03 / MOTOVIA STUDIO":"03 / STUDIO MOTOVIA","Your next scene":"Adegan berikutnya","starts here.":"dimulai di sini.","Try the interactive front-end preview. Select a vehicle image or video, choose a scene, and prepare your creative concept.":"Coba pratinjau interaktif. Pilih gambar atau video kendaraan, tentukan adegan, lalu siapkan konsep kreatifmu.","Prototype preview":"Pratinjau prototipe","Media stays in your browser. AI rendering, accounts, and payments are not connected yet.":"Media tetap berada di browser. Render AI, akun, dan pembayaran belum terhubung.","CREATIVE WORKSPACE":"RUANG KERJA KREATIF","Build your scene":"Bangun adeganmu","DEMO MODE":"MODE DEMO","Choose your ride media":"Pilih media kendaraanmu","JPG, PNG, WEBP, MP4, MOV, WEBM · up to 100 MB":"JPG, PNG, WEBP, MP4, MOV, WEBM · maksimal 100 MB","Browse files":"Pilih file","Your selected media will appear here":"Media yang kamu pilih akan muncul di sini","Replace":"Ganti","Remove":"Hapus","Choose a scene":"Pilih adegan","Aspect ratio":"Rasio aspek","Prepare my concept":"Siapkan konsepkku","Ready when you are · Demo mode":"Siap kapan saja · Mode demo","LOCAL ACTIVITY":"AKTIVITAS LOKAL","Render Job History":"Riwayat Job Render","Clear history":"Hapus riwayat","Search jobs":"Cari job","Search Job ID or file name":"Cari ID Job atau nama file","Status":"Status","All statuses":"Semua status","Complete":"Selesai","Processing":"Diproses","Queued":"Dalam antrean","Failed":"Gagal","Sort":"Urutkan","Newest first":"Terbaru","Oldest first":"Terlama","Saved only in this browser. This list contains demo metadata, not uploaded media or generated videos.":"Hanya tersimpan di browser ini. Daftar ini berisi metadata demo, bukan media yang diunggah atau video hasil generasi.",
    "04 / PLANNED MEMBERSHIPS":"04 / RENCANA PAKET","More room to":"Lebih banyak ruang untuk","create.":"berkreasi.","Early pricing concepts. Final plans and generation credits will be set after provider costs and output quality are validated.":"Konsep harga awal. Paket final dan kredit generasi ditentukan setelah biaya penyedia dan kualitas hasil diuji.","FOR THE CURIOUS":"UNTUK PEMULA","FOR THE CREATORS":"UNTUK KREATOR","FOR THE PROS":"UNTUK PROFESIONAL","POPULAR CONCEPT":"KONSEP POPULER","A first step into cinematic creativity.":"Langkah awal menuju kreativitas sinematik.","More creative space for your ideas.":"Ruang lebih luas untuk ide kreatifmu.","Designed for frequent visual creators.":"Dirancang untuk kreator visual aktif.","Planned monthly credits":"Rencana kredit bulanan","Core visual styles":"Gaya visual utama","Standard export options":"Opsi ekspor standar","Planned expanded credits":"Rencana kredit lebih besar","All core visual styles":"Semua gaya visual utama","Priority workflow concept":"Konsep alur kerja prioritas","Planned higher credit allowance":"Rencana alokasi kredit lebih tinggi","Advanced style concepts":"Konsep gaya lanjutan","Enhanced export options":"Opsi ekspor lebih lengkap","Explore the demo ↗":"Jelajahi demo ↗","Prices are illustrative and are not currently available for purchase. No payment provider or subscription is active.":"Harga hanya ilustrasi dan belum tersedia untuk dibeli. Belum ada penyedia pembayaran atau langganan yang aktif.",
    "05 / GOOD TO KNOW":"05 / INFORMASI","Questions,":"Pertanyaan,","answered.":"terjawab.","What is MOTOVIA AI?":"Apa itu MOTOVIA AI?","Can I generate a real AI video right now?":"Apakah saya bisa membuat video AI sungguhan sekarang?","Which files can I preview?":"File apa yang bisa saya pratinjau?","Are the displayed plans live?":"Apakah paket yang ditampilkan sudah aktif?","MOTOVIA AI is a product in development focused on helping people create cinematic vehicle visuals, starting with motorcycles.":"MOTOVIA AI adalah produk yang sedang dikembangkan untuk membantu pengguna membuat visual kendaraan sinematik, dimulai dari sepeda motor.","Not yet. The current website is an interactive front-end prototype. It can preview selected media locally, but it does not upload files or call an AI video service.":"Belum. Situs saat ini adalah prototipe antarmuka interaktif. Situs dapat menampilkan pratinjau media secara lokal, tetapi tidak mengunggah file atau memanggil layanan video AI.","The demo accepts common image formats and selected video formats such as JPG, PNG, WEBP, MP4, MOV, and WEBM, subject to your browser's support.":"Demo menerima format gambar umum dan format video tertentu seperti JPG, PNG, WEBP, MP4, MOV, dan WEBM, bergantung pada dukungan browser.","No. Prices are planning examples only. Credits, final pricing, and payment options will be confirmed after testing AI provider costs.":"Belum. Harga hanya contoh perencanaan. Kredit, harga final, dan opsi pembayaran akan ditentukan setelah pengujian biaya penyedia AI.",
    "THE ROAD IS YOURS":"JALAN ADA DI TANGANMU","Imagine beyond":"Bayangkan melampaui","the ordinary.":"yang biasa.","Step into the studio ↗":"Masuk ke studio ↗","TRANSFORM YOUR RIDE. REDEFINE YOUR WORLD.":"UBAH KENDARAANMU. DEFINISIKAN DUNIAMU.","An independent product in development.":"Produk independen yang sedang dikembangkan.","BACK TO TOP ↑":"KEMBALI KE ATAS ↑",
    "Preferences saved on this device.":"Preferensi berhasil disimpan di perangkat ini.",
    "Could not save preferences in this browser.":"Preferensi tidak dapat disimpan di browser ini.",
    "Signed out of the local demo profile. Job history was kept.":"Berhasil keluar dari profil demo lokal. Riwayat job tetap tersimpan.",
    "Could not clear the local demo profile.":"Profil demo lokal tidak dapat dihapus.",
    "Media removed. Choose another file whenever you're ready.":"Media dihapus. Pilih file lain kapan saja.",
    "Media ready. Choose a scene and prepare the demo concept.":"Media siap. Pilih adegan dan siapkan konsep demo.",
    "Unsupported file type. Choose JPG, PNG, WEBP, MP4, MOV, or WEBM.":"Jenis file tidak didukung. Pilih JPG, PNG, WEBP, MP4, MOV, atau WEBM.",
    "File is larger than 100 MB. Choose a smaller file.":"Ukuran file lebih dari 100 MB. Pilih file yang lebih kecil.",
    "Please choose a vehicle photo or video first.":"Pilih foto atau video kendaraan terlebih dahulu.",
    "Demo job queued…":"Job demo masuk antrean…",
    "Simulating the creative workflow…":"Mensimulasikan alur kerja kreatif…",
    "Demo simulation complete. No AI video was generated.":"Simulasi demo selesai. Tidak ada video AI yang dibuat.",
    "Selected demo job removed from this browser.":"Job demo yang dipilih dihapus dari browser ini.",
    "Demo job history cleared from this browser.":"Riwayat job demo dihapus dari browser ini.",
    "No demo jobs yet. Completed simulations will appear here.":"Belum ada job demo. Simulasi yang selesai akan muncul di sini.",
    "View details":"Lihat detail","Hide details":"Sembunyikan detail","Delete":"Hapus",
    "Job ID":"ID Job","Source file":"File sumber","Scene":"Adegan","Aspect ratio":"Rasio aspek","Created":"Dibuat","Output":"Hasil",
    "Vehicle media":"Media kendaraan","Scene not set":"Adegan belum dipilih","Not specified":"Tidak ditentukan",
    "No AI video generated — demo simulation only":"Tidak ada video AI yang dibuat — hanya simulasi demo",
    "Run demo again":"Jalankan demo lagi","Preparing demo…":"Menyiapkan demo…",
    "Enter a display name":"Masukkan nama tampilan",
    "Showing ":"Menampilkan "," of ":" dari "," saved jobs.":" job tersimpan.",
    "Could not update browser job history.":"Riwayat job di browser tidak dapat diperbarui.",
    "Could not clear browser history storage.":"Penyimpanan riwayat di browser tidak dapat dibersihkan.",
    "Demo completed, but browser storage is unavailable. Job history was not saved.":"Demo selesai, tetapi penyimpanan browser tidak tersedia. Riwayat job tidak disimpan.",
    "Demo could not be completed. Please try again. No media was uploaded.":"Demo tidak dapat diselesaikan. Silakan coba lagi. Tidak ada media yang diunggah.",
    "unknown":"tidak diketahui",
    "Scene selected: ":"Adegan dipilih: ",". Add your media to run the demo simulation.":". Tambahkan media untuk menjalankan simulasi demo."
  };
  const originalText = new WeakMap();
  function applyLanguage(language) {
    const isIndonesian = language === "id";
    document.documentElement.lang = isIndonesian ? "id" : "en";
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (!originalText.has(node)) originalText.set(node, node.nodeValue);
      const base = originalText.get(node);
      const trimmed = base.trim();
      if (!trimmed) continue;
      const translated = isIndonesian ? translations[trimmed] : null;
      if (translated) node.nodeValue = base.replace(trimmed, translated);
      else if (!isIndonesian) node.nodeValue = base;
    }
    document.querySelectorAll("[placeholder]").forEach(el => {
      if (!el.dataset.originalPlaceholder) el.dataset.originalPlaceholder = el.placeholder;
      el.placeholder = isIndonesian ? (translations[el.dataset.originalPlaceholder] || el.dataset.originalPlaceholder) : el.dataset.originalPlaceholder;
    });
    document.querySelectorAll("[aria-label]").forEach(el => {
      if (!el.dataset.originalAria) el.dataset.originalAria = el.getAttribute("aria-label");
      el.setAttribute("aria-label", isIndonesian ? (translations[el.dataset.originalAria] || el.dataset.originalAria) : el.dataset.originalAria);
    });
  }
  const languageObserver = new MutationObserver(() => {
    const language = readDemoProfile().language || "en";
    if (language === "id") applyLanguage("id");
  });
  languageObserver.observe(document.body, { childList: true, subtree: true });

  function setStatus(message) { status.textContent = (readDemoProfile().language === "id" ? (translations[message] || message) : message); }
  const VALID_JOB_STATES = new Set(["queued", "processing", "complete", "failed"]);
  const VALID_FORMATS = new Set(["Vertical 9:16", "Landscape 16:9", "Square 1:1"]);
  const VALID_LANGUAGES = new Set(["en", "id"]);
  const VALID_APPEARANCES = new Set(["dark", "light"]);
  function safeText(value, maxLength, fallback = "") {
    return typeof value === "string" ? value.trim().slice(0, maxLength) : fallback;
  }
  function normalizeDemoProfile(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) return {};
    return {
      displayName: safeText(value.displayName, 32),
      language: VALID_LANGUAGES.has(value.language) ? value.language : "en",
      appearance: VALID_APPEARANCES.has(value.appearance) ? value.appearance : "dark"
    };
  }
  function isValidJob(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) return false;
    if (typeof value.id !== "string" || !/^demo-[a-z0-9-]{6,100}$/i.test(value.id)) return false;
    if (!VALID_JOB_STATES.has(value.state)) return false;
    if (typeof value.createdAt !== "string" || !Number.isFinite(Date.parse(value.createdAt))) return false;
    if (typeof value.scene !== "string" || !value.scene.trim() || value.scene.length > 80) return false;
    if (!VALID_FORMATS.has(value.format)) return false;
    if (typeof value.fileName !== "string" || !value.fileName.trim() || value.fileName.length > 255) return false;
    return true;
  }
  function readJobHistory() {
    try {
      const saved = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      if (!Array.isArray(saved)) return [];
      return saved.filter(isValidJob).slice(0, 10);
    } catch (error) { return []; }
  }

  function readDemoProfile() {
    try {
      const saved = JSON.parse(localStorage.getItem(PROFILE_KEY) || "{}");
      if (!saved || typeof saved !== "object" || Array.isArray(saved)) return {};
      return normalizeDemoProfile(saved);
    } catch (error) { return {}; }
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
    applyLanguage(profile.language || "en");
  }
  settingsForm.addEventListener("submit", event => {
    event.preventDefault();
    const profile = normalizeDemoProfile({
      displayName: displayNameInput.value,
      language: preferredLanguage.value,
      appearance: appearanceSelect.value
    });
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
      renderDemoProfile();
      settingsStatus.textContent = profile.language === "id" ? "Preferensi berhasil disimpan di perangkat ini." : "Preferences saved on this device.";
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
    historyResults.textContent = readDemoProfile().language === "id" ? "Menampilkan " + jobs.length + " dari " + allJobs.length + " job tersimpan." : "Showing " + jobs.length + " of " + allJobs.length + " saved jobs.";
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
        const language = readDemoProfile().language;
        const prompt = language === "id"
          ? "Hapus job demo ini dari riwayat pada perangkat ini? Tindakan ini tidak dapat dibatalkan."
          : "Delete this demo job from the history on this device? This action cannot be undone.";
        if (!window.confirm(prompt)) return;
        const remaining = readJobHistory().filter(item => item.id !== job.id);
        try {
          localStorage.setItem(HISTORY_KEY, JSON.stringify(remaining));
          renderJobHistory();
          setStatus(language === "id" ? "Job demo berhasil dihapus dari perangkat ini." : "Demo job removed from this device.");
        } catch (error) {
          setStatus(language === "id" ? "Riwayat job tidak dapat diperbarui di browser ini." : "Could not update browser job history.");
        }
      });
      const actions = document.createElement("div");
      actions.className = "history-actions";
      actions.append(badge, viewButton, deleteButton);
      row.append(details, actions);
      historyList.append(row, detailPanel);
    });
  }
  function saveCompletedJob(job) {
    const record = {
      id: job.id, state: job.state, scene: job.scene, format: job.format,
      fileName: job.fileName, createdAt: job.createdAt
    };
    if (!isValidJob(record)) {
      setStatus("Could not update browser job history.");
      return;
    }
    const jobs = readJobHistory();
    jobs.unshift(record);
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
    const isIndonesian = preferredLanguage && preferredLanguage.value === "id";
    const message = isIndonesian
      ? "Hapus seluruh riwayat job demo dari perangkat ini? Tindakan ini tidak dapat dibatalkan."
      : "Clear all demo job history from this device? This action cannot be undone.";
    if (!window.confirm(message)) return;
    try {
      localStorage.removeItem(HISTORY_KEY);
      renderJobHistory();
      setStatus(isIndonesian
        ? "Seluruh riwayat job demo telah dihapus dari perangkat ini."
        : "All demo job history has been cleared from this device.");
    } catch (error) {
      setStatus(isIndonesian
        ? "Riwayat job tidak dapat dihapus dari penyimpanan browser."
        : "Could not clear browser history storage.");
    }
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