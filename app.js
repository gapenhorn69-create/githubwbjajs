// ---- ticker headlines ----
const headlines = [
  "FALCONS WIN FIRST MAJOR — DEFEAT FURIA 3-0 IN COLOGNE",
  "m0NESY NAMED GRAND FINAL MVP",
  "FALLEN CONFIRMS RETIREMENT AT END OF 2026",
  "9z'S RUN ELECTRIFIES ARGENTINE CS SCENE",
  "KARRIGAN LIFTS SECOND MAJOR TROPHY",
  "NEXT STOP: FIRELEAGUE MAJOR, BUENOS AIRES 2027"
];
document.getElementById("tickerTrack").textContent = headlines.join("     //     ");

// ---- relative publish time + live -> final status ----
const pubTimeEl = document.getElementById("pubTime");
const statusLabel = document.getElementById("statusLabel");
const dot = document.querySelector(".dot");

const publishedAt = new Date("2026-06-21T18:00:00");
const now = new Date();
const diffMs = now - publishedAt;
const diffHrs = Math.round(diffMs / (1000 * 60 * 60));

if (diffHrs >= 0) {
  pubTimeEl.textContent = diffHrs < 48
    ? `Updated ${diffHrs}h ago`
    : "Jun 21, 2026";
}

// Match is over — swap the "LIVE" pulse to a calm "FINAL" after a beat,
// just like a broadcast graphic settles once the series ends.
setTimeout(() => {
  statusLabel.textContent = "FINAL";
  dot.style.animation = "none";
  dot.style.background = "#8b8b93";
}, 2600);

// ---- tag toast on hover / tap of formatted text ----
const toast = document.getElementById("tagToast");
let hideTimer;

document.querySelectorAll(".story-body [data-tag]").forEach((el) => {
  const reveal = () => {
    toast.textContent = el.dataset.tag;
    toast.classList.add("show");
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => toast.classList.remove("show"), 1400);
  };
  el.addEventListener("mouseenter", reveal);
  el.addEventListener("click", reveal);
});

// ---- legend pills also flash the matching toast ----
document.querySelectorAll(".legend-pill").forEach((pill) => {
  pill.addEventListener("mouseenter", () => {
    toast.textContent = `<${pill.dataset.pill}>`;
    toast.classList.add("show");
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => toast.classList.remove("show"), 1400);
  });
});
