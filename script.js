// =====================================================
// කමල් Fish - script.js  (මුල් පිටුව සඳහා)
// prices.json ගොනුව කියවලා මිල ගණන් පෙන්වනවා
// =====================================================

// Footer අවුරුද්ද
document.getElementById("year").textContent = new Date().getFullYear();

// ජංගම මෙනුව
const nav = document.getElementById("nav");
document.getElementById("menuBtn").addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

// වීඩියෝ ගොනුව නැත්නම් වීඩියෝ කොටස සඟවන්න
const video = document.getElementById("shopVideo");
video.querySelector("source").addEventListener("error", () => {
  document.getElementById("video").style.display = "none";
});

// මිල ගණන් පෙන්වීම
function formatDate(iso) {
  const d = new Date(iso + "T00:00:00");
  if (isNaN(d)) return iso;
  return d.toLocaleDateString("si-LK", { year: "numeric", month: "long", day: "numeric" });
}

async function loadPrices() {
  const grid = document.getElementById("priceGrid");
  try {
    // ?t=... දාන්නේ පරණ (cache) මිල නොපෙනීමට
    const res = await fetch("prices.json?t=" + Date.now());
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();

    document.getElementById("updated").textContent = "යාවත්කාලීන කළ දිනය: " + formatDate(data.updated);

    if (data.notice) {
      const n = document.getElementById("notice");
      n.textContent = "📢 " + data.notice;
      n.hidden = false;
    }

    grid.innerHTML = "";
    data.items.forEach(item => {
      const card = document.createElement("div");
      card.className = "price-card" + (item.available ? "" : " sold");

      const h3 = document.createElement("h3");
      h3.textContent = item.name;
      const en = document.createElement("div");
      en.className = "en";
      en.textContent = item.en || "";
      const price = document.createElement("div");
      price.className = "price";
      price.innerHTML = "Rs. " + Number(item.price).toLocaleString("en-US") +
        " <small>/ " + (item.unit || "kg") + "</small>";

      card.append(h3, en, price);
      if (!item.available) {
        const b = document.createElement("span");
        b.className = "badge";
        b.textContent = "ඉවරයි";
        card.append(b);
      }
      grid.append(card);
    });
  } catch (err) {
    document.getElementById("updated").textContent = "මිල ගණන් පූරණය කළ නොහැකි විය. කරුණාකර අමතන්න.";
    console.error(err);
  }
}
loadPrices();
