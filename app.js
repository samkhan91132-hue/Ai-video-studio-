const $ = (id) => document.getElementById(id);
let mode = "text";
let uploadedImage = "";
let latestConcept = null;

const promptBox = $("prompt");
const statusBox = $("status");
$("year").textContent = new Date().getFullYear();

function setMode(next) {
  mode = next;
  $("textTab").classList.toggle("active", mode === "text");
  $("imageTab").classList.toggle("active", mode === "image");
  $("textTab").setAttribute("aria-selected", String(mode === "text"));
  $("imageTab").setAttribute("aria-selected", String(mode === "image"));
  $("uploadPanel").classList.toggle("hidden", mode !== "image");
}
$("textTab").addEventListener("click", () => setMode("text"));
$("imageTab").addEventListener("click", () => setMode("image"));

promptBox.addEventListener("input", () => {
  if (promptBox.value.length > 600) promptBox.value = promptBox.value.slice(0, 600);
  $("charCount").textContent = `${promptBox.value.length} / 600`;
});

$("enhanceBtn").addEventListener("click", () => {
  const raw = promptBox.value.trim();
  if (!raw) {
    status("Add a short idea first, then I can expand it into a more detailed prompt.");
    promptBox.focus();
    return;
  }
  const style = $("style").value.toLowerCase();
  const enhanced = `${raw.replace(/[.!?]+$/, "")}. ${style} visual style, expressive subject movement, carefully composed scene, soft cinematic lighting, rich details, smooth camera movement, consistent characters and environment. No text, subtitles, logos or watermarks.`;
  promptBox.value = enhanced.slice(0, 600);
  $("charCount").textContent = `${promptBox.value.length} / 600`;
  status("Prompt enhanced using a built-in template. No external AI service was used.");
});

$("imageUpload").addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (!file) return;
  if (file.size > 5 * 1024 * 1024) {
    status("That image is larger than 5 MB. Please choose a smaller file.");
    event.target.value = "";
    return;
  }
  if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
    status("Please choose a PNG, JPG or WEBP image.");
    event.target.value = "";
    return;
  }
  if (uploadedImage) URL.revokeObjectURL(uploadedImage);
  uploadedImage = URL.createObjectURL(file);
  $("imagePreview").innerHTML = `<img alt="Selected reference image" src="${uploadedImage}">`;
  $("imagePreview").classList.remove("hidden");
  status(`Image selected: ${escapeHtml(file.name)}. It will be referenced in this demo only.`);
});

$("generateBtn").addEventListener("click", () => {
  const prompt = promptBox.value.trim();
  if (!prompt) {
    status("Please describe the video you want to create.");
    promptBox.focus();
    return;
  }
  if (mode === "image" && !uploadedImage) {
    status("Please choose a reference image for image-to-video mode.");
    return;
  }
  const button = $("generateBtn");
  button.disabled = true;
  button.textContent = "Preparing concept…";
  status("Preparing your demo preview…");
  setTimeout(() => {
    latestConcept = {
      id: Date.now(),
      prompt,
      mode,
      style: $("style").value,
      duration: $("duration").value,
      ratio: $("ratio").value,
      created: new Date().toLocaleString()
    };
    $("resultPrompt").textContent = prompt;
    $("resultStyle").textContent = latestConcept.style;
    $("resultDuration").textContent = latestConcept.duration;
    $("resultRatio").textContent = latestConcept.ratio;
    $("resultSection").classList.remove("hidden");
    button.disabled = false;
    button.innerHTML = "<span>✦</span> Generate demo preview";
    status("Demo preview ready. This is a concept card, not a generated video file.");
    $("resultSection").scrollIntoView({ behavior: "smooth", block: "start" });
  }, 700);
});

$("saveBtn").addEventListener("click", () => {
  if (!latestConcept) return;
  const items = getItems();
  items.unshift(latestConcept);
  localStorage.setItem("aivs-concepts", JSON.stringify(items.slice(0, 20)));
  renderHistory();
  status("Concept saved in this browser.");
});

$("clearBtn").addEventListener("click", () => {
  localStorage.removeItem("aivs-concepts");
  renderHistory();
  status("Saved concepts cleared from this browser.");
});

function getItems() {
  try { return JSON.parse(localStorage.getItem("aivs-concepts") || "[]"); }
  catch { return []; }
}
function renderHistory() {
  const items = getItems();
  const history = $("history");
  if (!items.length) {
    history.innerHTML = `<div class="empty-state"><span>▤</span><b>No saved concepts yet</b><small>Your saved ideas will appear here.</small></div>`;
    return;
  }
  history.innerHTML = items.map(item => `
    <article class="history-item">
      <div><b>${escapeHtml(item.prompt.slice(0, 75))}${item.prompt.length > 75 ? "…" : ""}</b>
      <small>${escapeHtml(item.style)} · ${escapeHtml(item.duration)} · ${escapeHtml(item.created)}</small></div>
      <span aria-label="Saved">✓</span>
    </article>`).join("");
}
function status(message) {
  statusBox.textContent = message;
  statusBox.classList.remove("hidden");
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
renderHistory();
