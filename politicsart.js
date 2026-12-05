/* World Politics Atlas: drawings for entries with no free photo, picked from what the entry is. */
(function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const hueOf = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
  const E = {
    capitol: h => `<path d="M60 58L110 28l50 30z" fill="#e8edf3" stroke="#7d8a99" stroke-width="3" stroke-linejoin="round"/><rect x="62" y="60" width="96" height="6" fill="#cfd8e3"/>${[70, 90, 110, 130, 150].map(x => `<rect x="${x - 4}" y="68" width="8" height="44" fill="#e8edf3" stroke="#7d8a99" stroke-width="1.5"/>`).join("")}<rect x="54" y="112" width="112" height="10" fill="#cfd8e3" stroke="#7d8a99" stroke-width="2"/><path d="M110 28v-10" stroke="#7d8a99" stroke-width="2"/><path d="M110 18h14l-4 4 4 4h-14z" fill="hsl(${h} 70% 55%)"/>`,
    ballot: h => `<rect x="62" y="70" width="96" height="52" rx="6" fill="hsl(${h} 50% 45%)" stroke="hsl(${h} 40% 25%)" stroke-width="3"/><rect x="92" y="68" width="36" height="6" rx="3" fill="#1d2640"/><path d="M96 70V30h34v40" fill="#fff" stroke="#7d8a99" stroke-width="2"/><path d="M102 46l6 8 14-16" stroke="hsl(${h} 70% 45%)" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    flag: h => `<path d="M70 22v108" stroke="#9aa4b2" stroke-width="4" stroke-linecap="round"/><path d="M72 26q24-10 46 0t46 0v50q-24 10-46 0t-46 0z" fill="hsl(${h} 65% 50%)"/><path d="M72 42q24-10 46 0t46 0v12q-24 10-46 0t-46 0z" fill="hsl(${(h + 150) % 360} 65% 60%)"/>`,
    scales: h => `<path d="M110 30v88M80 120h60" stroke="hsl(${h} 50% 60%)" stroke-width="5" stroke-linecap="round"/><path d="M66 46h88" stroke="hsl(${h} 50% 60%)" stroke-width="4"/><path d="M66 46l-16 34h32zM154 46l-16 34h32z" fill="none" stroke="hsl(${h} 50% 60%)" stroke-width="2.5"/><path d="M50 80q16 14 32 0M138 80q16 14 32 0" fill="hsl(${h} 50% 60%)"/><circle cx="110" cy="28" r="6" fill="hsl(${h} 50% 60%)"/>`,
    scroll: h => `<rect x="70" y="34" width="80" height="84" fill="#f3e6c4" stroke="#a88a4a" stroke-width="3"/><ellipse cx="70" cy="76" rx="8" ry="42" fill="#e2cf9f" stroke="#a88a4a" stroke-width="3"/><ellipse cx="150" cy="76" rx="8" ry="42" fill="#e2cf9f" stroke="#a88a4a" stroke-width="3"/>${[48, 60, 72, 84, 96].map(y => `<path d="M84 ${y}h52" stroke="#a88a4a" stroke-width="2.5"/>`).join("")}<circle cx="126" cy="106" r="7" fill="hsl(${h} 70% 45%)"/>`,
    globe: h => `<circle cx="110" cy="72" r="46" fill="#1d3a5f" stroke="hsl(${h} 70% 60%)" stroke-width="3"/><ellipse cx="110" cy="72" rx="20" ry="46" fill="none" stroke="hsl(${h} 70% 60%)" stroke-width="2"/><path d="M64 72h92M70 50h80M70 94h80" stroke="hsl(${h} 70% 60%)" stroke-width="2"/><path d="M84 120q26 14 52 0" stroke="#7ee8d6" stroke-width="4" fill="none"/>`,
    fist: h => `<path d="M88 60q0-12 10-12h30q12 0 12 12v24q0 18-14 26v16H96v-16q-8-6-8-20z" fill="hsl(${h} 55% 55%)" stroke="hsl(${h} 45% 28%)" stroke-width="3" stroke-linejoin="round"/>${[96, 108, 120].map(x => `<path d="M${x} 50v20" stroke="hsl(${h} 45% 28%)" stroke-width="2"/>`).join("")}`,
    megaphone: h => `<path d="M70 66h18l50-26v72l-50-26H70z" fill="hsl(${h} 60% 55%)" stroke="hsl(${h} 45% 28%)" stroke-width="3" stroke-linejoin="round"/><path d="M80 86l8 26h12l-6-26" fill="hsl(${h} 45% 35%)"/><path d="M148 56q12 20 0 40M156 46q20 30 0 60" stroke="#ffd166" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    podium: h => `<circle cx="110" cy="36" r="13" fill="#f1c9a5"/><path d="M90 74q0-22 20-22t20 22z" fill="#2c3448"/><path d="M76 74h68l-8 50H84z" fill="hsl(${h} 50% 45%)" stroke="hsl(${h} 40% 25%)" stroke-width="3"/><circle cx="110" cy="96" r="9" fill="#ffd166"/>`,
    handshake: h => `<path d="M50 70l30-14 26 10 18-8 20 6 26 10-12 30-26 6-26-12-26 4z" fill="#f1c9a5" stroke="#a37b58" stroke-width="3" stroke-linejoin="round"/><path d="M50 70l-6 30 18 6M170 74l6 28-18 6" fill="none" stroke="hsl(${h} 50% 45%)" stroke-width="10" stroke-linecap="round"/>`,
    book: h => `<path d="M110 40q-24-12-50-6v80q26-6 50 6q24-12 50-6V34q-26-6-50 6z" fill="#e8edf3" stroke="#7d8a99" stroke-width="3" stroke-linejoin="round"/><path d="M110 40v80" stroke="#7d8a99" stroke-width="2"/><path d="M70 50q18-4 32 2M70 62q18-4 32 2M118 52q14-6 32-2M118 64q14-6 32-2" stroke="hsl(${h} 50% 50%)" stroke-width="2.5" fill="none"/>`
  };
  function pick(k, x) {
    if (k === "government" || k === "legislature") return "capitol";
    if (k === "ideology" || k === "thinker") return "book";
    if (k === "electoral" || k === "election") return "ballot";
    if (k === "party") return "flag";
    if (k === "court") return "scales";
    if (k === "constitution") return "scroll";
    if (k === "intorg") return "globe";
    if (k === "movement" || k === "activist") return "fist";
    if (k === "protest") return "megaphone";
    if (k === "politician") return "podium";
    if (k === "diplomat") return "handshake";
    return "capitol";
  }
  function draw(k, x) {
    const name = String(x[0] || ""), h = hueOf(name);
    return `<svg class="cardsvg" viewBox="0 0 220 160" preserveAspectRatio="xMidYMid meet" role="img"><circle cx="110" cy="74" r="62" fill="hsl(${h} 50% 35%)" opacity=".28"/>${E[pick(k, x)](h)}<text x="110" y="148" text-anchor="middle" font-size="${name.length > 28 ? 7.5 : 9}" font-weight="700" fill="#eef2fb" font-family="Inter, sans-serif">${esc(name.length > 40 ? name.slice(0, 39) + "…" : name)}</text></svg>`;
  }
  window.PoliticsArt = { draw, E };
})();