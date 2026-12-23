const input = document.getElementById('mediaInput');
const preview = document.getElementById('preview');
const status = document.getElementById('status');
let currentUrl = null;

input.addEventListener('change', () => {
  const file = input.files && input.files[0];
  if (!file) return;
  if (currentUrl) URL.revokeObjectURL(currentUrl);
  currentUrl = URL.createObjectURL(file);
  preview.replaceChildren();
  const isVideo = file.type.startsWith('video/');
  const media = document.createElement(isVideo ? 'video' : 'img');
  media.src = currentUrl;
  if (isVideo) { media.controls = true; media.muted = true; }
  media.alt = 'Selected vehicle preview';
  preview.appendChild(media);
  status.textContent = `Selected: ${file.name} · Local preview only; no upload or AI render.`;
});

document.getElementById('prepareBtn').addEventListener('click', () => {
  const file = input.files && input.files[0];
  if (!file) {
    status.textContent = 'Please select a vehicle photo or video first.';
    return;
  }
  const style = document.getElementById('styleSelect').value;
  const format = document.getElementById('formatSelect').value;
  status.textContent = `Demo prepared: ${style} · ${format}. AI generation is not connected yet.`;
});

document.getElementById('menuToggle').addEventListener('click', () => {
  document.getElementById('nav').classList.toggle('open');
});
document.querySelectorAll('#nav a').forEach(a => a.addEventListener('click', () => document.getElementById('nav').classList.remove('open')));
