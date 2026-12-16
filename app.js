const $ = (id) => document.getElementById(id);
let mode = "text";
let uploadedImageUrl = "";
const DB_NAME = "ai-video-studio-library";
const DB_VERSION = 1;
const STORE = "videos";
const BOBO_PROMPT = "A funny premium 3D cartoon comedy scene featuring Bobo, a cute black-and-white baby panda wearing his blue hoodie, and Kiki, a cute pale-blue baby elephant with large pink inner ears and pink cheeks. They are best friends in a colorful magical jungle. Bobo proudly discovers an enormous banana, tries to show off, accidentally slips gently on a banana peel and lands safely on a soft pile of leaves. Kiki reacts with a big joyful laugh and playful surprise. Keep both character designs consistent throughout the scene. Expressive faces, clear physical comedy, smooth natural animation, vibrant family-friendly colors, cinematic camera movement, polished 3D animation. No text, subtitles, logos or watermark.";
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
$("boboPreset").addEventListener("click", () => {
  $("prompt").value = BOBO_PROMPT;
  updateCount();
  status("Bobo & Kiki comedy prompt loaded. Adjust the scene before copying it.");
});
$("blankPreset").addEventListener("click", () => {
  $("prompt").value = "";
  updateCount();
  $("prompt").focus();
  status("Ready for a new idea.");
});
function updateCount() { $("charCount").textContent = `${$("prompt").value.length} / 1200`; }
$("prompt").addEventListener("input", updateCount);
$("enhanceBtn").addEventListener("click", () => {
  const raw = $("prompt").value.trim();
  if (!raw) return status("Write a video idea first.");
  const extra = " Maintain consistent character appearance and clothing across every frame. Use clear readable action, expressive reactions, smooth natural movement, coherent background details and a deliberate camera move. Family-friendly, polished visual storytelling. No text, subtitles, logos or watermark.";
  $("prompt").value = (raw.replace(/[.!?]+$/, "") + "." + extra).slice(0, 1200);
  updateCount();
  status("Prompt improved with a built-in writing template. No external AI service was used.");
});
$("imageUpload").addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (!file) return;
  if (file.size > 10 * 1024 * 1024) { status("Please choose an image smaller than 10 MB."); event.target.value = ""; return; }
  if (uploadedImageUrl) URL.revokeObjectURL(uploadedImageUrl);
  uploadedImageUrl = URL.createObjectURL(file);
  $("imagePreview").innerHTML = "";
  const img = document.createElement("img");
  img.alt = "Selected character reference";
  img.src = uploadedImageUrl;
  $("imagePreview").appendChild(img);
  $("imagePreview").classList.remove("hidden");
  status("Reference image preview loaded. Upload the same image separately to Google Flow if you want image-to-video.");
});
$("copyPromptBtn").addEventListener("click", async () => {
  const prompt = $("prompt").value.trim();
  if (!prompt) { status("Write or load a prompt before copying."); $("prompt").focus(); return; }
  const fullPrompt = prompt + ` Target duration: ${$("duration").value}. Aspect ratio: ${$("ratio").value}. Visual style: ${$("style").value}.`;
  try {
    await navigator.clipboard.writeText(fullPrompt);
    savePrompt(fullPrompt);
    status("Prompt copied and saved to your ideas. Open Google Flow and paste it into the prompt field.");
  } catch {
    $("prompt").focus();
    $("prompt").select();
    status("Clipboard access was blocked. Your prompt is selected; use Copy from your phone's text menu.");
  }
});
$("clearPromptsBtn").addEventListener("click", () => {
  localStorage.removeItem("aivs-v2-prompts");
  renderPrompts();
  status("Saved prompt ideas cleared.");
});
function savePrompt(prompt) {
  const items = getPrompts();
  items.unshift({id:Date.now(), prompt, created:new Date().toLocaleString()});
  localStorage.setItem("aivs-v2-prompts", JSON.stringify(items.slice(0,30)));
  renderPrompts();
}
function getPrompts() {
  try { return JSON.parse(localStorage.getItem("aivs-v2-prompts") || "[]"); } catch { return []; }
}
function renderPrompts() {
  const host = $("history");
  const items = getPrompts();
  host.innerHTML = "";
  if (!items.length) {
    host.innerHTML = '<div class="empty-state"><span>▤</span><b>No saved prompts yet</b><small>Save a prompt to reuse it later.</small></div>';
    return;
  }
  items.forEach(item => {
    const article = document.createElement("article");
    article.className = "history-item";
    const copy = document.createElement("div");
    const title = document.createElement("b");
    title.textContent = item.prompt.slice(0,110) + (item.prompt.length > 110 ? "…" : "");
    const meta = document.createElement("small");
    meta.textContent = item.created;
    copy.append(title,meta);
    const actions = document.createElement("div");
    actions.className = "item-actions";
    const load = document.createElement("button");
    load.className = "small-action";
    load.textContent = "Reuse";
    load.addEventListener("click", () => {
      $("prompt").value = item.prompt;
      updateCount();
      window.scrollTo({top:0,behavior:"smooth"});
      status("Saved prompt loaded into the editor.");
    });
    actions.append(load);
    article.append(copy,actions);
    host.append(article);
  });
}
function openDB() {
  return new Promise((resolve,reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE,{keyPath:"id",autoIncrement:true});
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}
async function importVideo(file) {
  if (!file) return;
  if (!file.type.startsWith("video/")) return status("Choose a video file such as MP4 or WebM.");
  if (file.size > 500 * 1024 * 1024) return status("This starter library supports videos up to 500 MB. Keep larger files in your phone Gallery.");
  try {
    const db = await openDB();
    await new Promise((resolve,reject) => {
      const tx = db.transaction(STORE,"readwrite");
      tx.objectStore(STORE).add({name:file.name,type:file.type,size:file.size,added:new Date().toLocaleString(),blob:file});
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
    db.close();
    status("Video imported into this browser's local library.");
    renderVideos();
  } catch (error) {
    status("Could not save this video in browser storage. Check available device storage and try a smaller file.");
  }
}
async function renderVideos() {
  const host = $("videoLibrary");
  host.innerHTML = "";
  try {
    const db = await openDB();
    const items = await new Promise((resolve,reject) => {
      const req = db.transaction(STORE,"readonly").objectStore(STORE).getAll();
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    db.close();
    if (!items.length) {
      host.innerHTML = '<div class="empty-state"><span>▣</span><b>No videos imported yet</b><small>Your downloaded clips will appear here.</small></div>';
      return;
    }
    items.sort((a,b) => b.id-a.id).forEach(item => {
      const url = URL.createObjectURL(item.blob);
      const card = document.createElement("article");
      card.className = "video-card";
      const video = document.createElement("video");
      video.src = url; video.controls = true; video.playsInline = true; video.preload = "metadata";
      const info = document.createElement("div"); info.className = "video-info";
      const name = document.createElement("b"); name.textContent = item.name;
      const meta = document.createElement("small"); meta.textContent = `${(item.size/1024/1024).toFixed(1)} MB · ${item.added}`;
      const actions = document.createElement("div"); actions.className = "item-actions";
      const download = document.createElement("a"); download.className = "small-action"; download.textContent = "Download"; download.href = url; download.download = item.name;
      const remove = document.createElement("button"); remove.className = "small-action danger"; remove.textContent = "Remove";
      remove.addEventListener("click", () => deleteVideo(item.id));
      info.append(name,meta,actions); actions.append(download,remove);
      card.append(video,info); host.append(card);
    });
  } catch {
    host.innerHTML = '<div class="empty-state"><b>Local library unavailable</b><small>This browser may not support local video storage.</small></div>';
  }
}
async function deleteVideo(id) {
  try {
    const db = await openDB();
    await new Promise((resolve,reject) => {
      const tx = db.transaction(STORE,"readwrite");
      tx.objectStore(STORE).delete(id);
      tx.oncomplete = resolve; tx.onerror = () => reject(tx.error);
    });
    db.close(); renderVideos(); status("Video removed from this browser library. Your original phone file is unchanged.");
  } catch { status("Could not remove this video."); }
}
$("videoImport").addEventListener("change", event => {
  importVideo(event.target.files[0]);
  event.target.value = "";
});
function status(message) {
  $("status").textContent = message;
  $("status").classList.remove("hidden");
}
renderPrompts();
renderVideos();