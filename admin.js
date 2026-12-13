// =====================================================
// admin.js - මිල ගණන් වෙනස් කරන පිටුව
// ක්‍රියාකාරීත්වය: ඔබේ GitHub Token එකෙන් prices.json ගොනුව GitHub එකේම යාවත්කාලීන කරනවා.
// Token එක නැති කෙනෙකුට සේව් කරන්න බෑ.
// =====================================================

// ★★★ මේ 4 පමණක් ඔබේ GitHub තොරතුරු වලට වෙනස් කරන්න ★★★
const OWNER  = "bhashithasankalpa1019-boop";   // ඔබේ GitHub username එක
const REPO   = "kamal-fish";             // repository නම
const BRANCH = "main";                   // බොහෝ විට main
const FILE   = "prices.json";            // වෙනස් කරන්න එපා
// ★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★★

const API = `https://api.github.com/repos/${OWNER}/${REPO}/contents/${FILE}`;
const $ = id => document.getElementById(id);
let fileSha = null;

function say(msg, type = "") {
  const s = $("status");
  s.textContent = msg;
  s.className = "status " + type;
}
const getToken = () => { try { return localStorage.getItem("kf_token"); } catch { return null; } };
const headers = () => ({
  "Authorization": "Bearer " + getToken(),
  "Accept": "application/vnd.github+json"
});

// ---- UTF-8 (සිංහල) සුරක්ෂිතව base64 කිරීම ----
function toBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  bytes.forEach(b => bin += String.fromCharCode(b));
  return btoa(bin);
}
function fromBase64(b64) {
  const bin = atob(b64.replace(/\n/g, ""));
  return new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0)));
}

// ---- පේළියක් හදන්න ----
function addRow(item = { name: "", en: "", price: "", unit: "kg", available: true }) {
  const row = document.createElement("div");
  row.className = "rows item";
  row.innerHTML = `
    <input type="text"   class="f-name"  placeholder="බලයා">
    <input type="text"   class="f-en"    placeholder="Tuna">
    <input type="number" class="f-price" placeholder="1800" min="0" step="10" inputmode="numeric">
    <input type="text"   class="f-unit"  placeholder="kg">
    <input type="checkbox" class="f-avail" title="තියෙනවා">
    <button class="del" type="button" title="මකන්න">🗑</button>`;
  row.querySelector(".f-name").value  = item.name;
  row.querySelector(".f-en").value    = item.en || "";
  row.querySelector(".f-price").value = item.price;
  row.querySelector(".f-unit").value  = item.unit || "kg";
  row.querySelector(".f-avail").checked = !!item.available;
  row.querySelector(".del").onclick = () => {
    if (confirm("මේ මාළුවා ලැයිස්තුවෙන් ඉවත් කරන්නද?")) row.remove();
  };
  $("rows").append(row);
}

// ---- GitHub එකෙන් prices.json කියවන්න ----
async function loadData() {
  say("පූරණය වෙමින්...");
  const res = await fetch(API + "?ref=" + BRANCH + "&t=" + Date.now(), { headers: headers() });
  if (res.status === 401) throw new Error("Token එක වැරදියි හෝ කල් ඉකුත් වී ඇත.");
  if (res.status === 404) throw new Error("Repository එක හෝ prices.json හමු නොවීය. admin.js වල OWNER / REPO පරීක්ෂා කරන්න.");
  if (!res.ok) throw new Error("GitHub දෝෂය: " + res.status);
  const meta = await res.json();
  fileSha = meta.sha;
  const data = JSON.parse(fromBase64(meta.content));

  $("dateInput").value = new Date().toISOString().slice(0, 10);
  $("noticeInput").value = data.notice || "";
  $("rows").innerHTML = "";
  data.items.forEach(addRow);
  say("");
}

// ---- සේව් කරන්න ----
async function save() {
  const items = [...document.querySelectorAll("#rows .item")].map(r => ({
    name:  r.querySelector(".f-name").value.trim(),
    en:    r.querySelector(".f-en").value.trim(),
    price: Number(r.querySelector(".f-price").value),
    unit:  r.querySelector(".f-unit").value.trim() || "kg",
    available: r.querySelector(".f-avail").checked
  })).filter(i => i.name);

  if (items.some(i => !(i.price >= 0))) return say("සියලු මාළු වලට මිලක් දාන්න.", "err");

  const out = {
    updated: $("dateInput").value,
    notice: $("noticeInput").value.trim(),
    items
  };

  $("saveBtn").disabled = true;
  say("සේව් වෙමින්...");
  try {
    const res = await fetch(API, {
      method: "PUT",
      headers: { ...headers(), "Content-Type": "application/json" },
      body: JSON.stringify({
        message: "මිල ගණන් යාවත්කාලීන කිරීම " + out.updated,
        content: toBase64(JSON.stringify(out, null, 2) + "\n"),
        sha: fileSha,
        branch: BRANCH
      })
    });
    if (res.status === 409) throw new Error("වෙනත් තැනකින් වෙනස් කර ඇත. පිටුව Refresh කර නැවත උත්සාහ කරන්න.");
    if (res.status === 403 || res.status === 401) throw new Error("Token එකට ලිවීමේ අවසරය නැත (Contents: Read and write).");
    if (!res.ok) throw new Error("GitHub දෝෂය: " + res.status);
    const r = await res.json();
    fileSha = r.content.sha;
    say("✅ සේව් විය! වෙබ් අඩවියේ මිල 1–2 මිනිත්තුවකින් වෙනස් වේ.", "ok");
  } catch (e) {
    say("❌ " + e.message, "err");
  } finally {
    $("saveBtn").disabled = false;
  }
}

// ---- පිටුව පටන් ගැනීම ----
async function start() {
  if (OWNER.startsWith("YOUR-")) {
    return say("admin.js ගොනුවේ OWNER (GitHub username) වෙනස් කරන්න.", "err");
  }
  if (!getToken()) { $("loginBox").hidden = false; $("editorBox").hidden = true; return; }
  $("loginBox").hidden = true;
  try {
    await loadData();
    $("editorBox").hidden = false;
  } catch (e) {
    say("❌ " + e.message, "err");
    $("loginBox").hidden = false;
  }
}

$("loginBtn").onclick = () => {
  const t = $("tokenInput").value.trim();
  if (!t) return;
  try { localStorage.setItem("kf_token", t); } catch {}
  $("tokenInput").value = "";
  start();
};
$("logoutBtn").onclick = () => {
  try { localStorage.removeItem("kf_token"); } catch {}
  location.reload();
};
$("addBtn").onclick = () => addRow();
$("saveBtn").onclick = save;
start();
