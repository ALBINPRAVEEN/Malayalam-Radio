import { stations, filterStations } from "./stations.js";

const storageKey = "malayalam-radio-favorites-v1";
const search = document.querySelector("#search");
const grid = document.querySelector("#station-grid");
const count = document.querySelector("#count");
const filters = [...document.querySelectorAll("[data-filter]")];
const player = document.querySelector("#radio-player");
const frameBox = document.querySelector("#player-frame");
let playerTrigger = null;
let activeFilter = "all";
let favorites = [];
try {
  const stored = JSON.parse(localStorage.getItem(storageKey) || "[]");
  if (Array.isArray(stored)) favorites = stored.filter(id => stations.some(s => s.id === id));
} catch { /* Storage is optional. */ }

function el(tag, className, title) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (title) node.textContent = title;
  return node;
}
function toggleFavorite(id) {
  favorites = favorites.includes(id) ? favorites.filter(item => item !== id) : [...favorites, id];
  try { localStorage.setItem(storageKey, JSON.stringify(favorites)); } catch { /* Remain usable in private browsers. */ }
  render(id);
}
function listen(station, trigger) {
  if (!station.player) return;
  playerTrigger = trigger;
  document.querySelector("#player-title").textContent = station.name;
  document.querySelector("#player-provider").textContent = station.player.provider === "tunein" ? "TuneIn embedded player" : "Official broadcaster listening page";
  document.querySelector("#player-fallback").href = station.url;
  const frame = el("iframe", station.player.provider === "tunein" ? "radio-frame tunein-frame" : "radio-frame broadcaster-frame");
  frame.title = station.name + " radio player";
  frame.src = station.player.url;
  frame.allow = "autoplay; encrypted-media; fullscreen";
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  frameBox.replaceChildren(frame);
  if (!player.open) player.showModal();
}
function closePlayer() {
  frameBox.replaceChildren();
  if (player.open) player.close();
  playerTrigger?.focus();
  playerTrigger = null;
}
document.querySelector("#close-player").addEventListener("click", closePlayer);
player.addEventListener("cancel", event => { event.preventDefault(); closePlayer(); });

function card(station) {
  const node = el("article", "station-card");
  const top = el("div", "card-top");
  const art = el("span", `station-art ${station.color}`, station.initials);
  art.setAttribute("aria-hidden", "true");
  const favorite = el("button", "favorite", favorites.includes(station.id) ? "♥" : "♡");
  favorite.type = "button";
  favorite.dataset.station = station.id;
  favorite.setAttribute("aria-pressed", String(favorites.includes(station.id)));
  favorite.setAttribute("aria-label", `${favorites.includes(station.id) ? "Remove" : "Add"} ${station.name} ${favorites.includes(station.id) ? "from" : "to"} favorites`);
  favorite.addEventListener("click", () => toggleFavorite(station.id));
  top.append(art, favorite);
  const name = el("h3", "", station.name);
  const location = el("p", "station-location", station.location);
  const meta = el("div", "station-meta");
  meta.append(el("span", "frequency", station.frequency), el("span", "", station.type));
  const link = el("a", "station-link", "Open station ↗");
  link.href = station.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", `Open ${station.name} on its broadcaster website`);
  node.append(top, name, location, meta);
  if (station.player) {
    const play = el("button", "station-play", "▶ Listen here");
    play.type = "button";
    play.setAttribute("aria-label", `Listen to ${station.name} in this app`);
    play.addEventListener("click", () => listen(station, play));
    node.append(play);
    link.classList.add("station-external");
    link.textContent = "Broadcaster website ↗";
  }
  node.append(link);
  return node;
}
function render(focusId) {
  const filtered = filterStations(stations, search.value, activeFilter, favorites);
  count.textContent = `${filtered.length} station${filtered.length === 1 ? "" : "s"}`;
  grid.replaceChildren();
  if (!filtered.length) {
    grid.append(el("p", "empty", activeFilter === "favorites" ? "No matching favorites yet. Save stations using the heart button." : "No stations match your search. Try a different name or place."));
  } else {
    for (const station of filtered) grid.append(card(station));
  }
  if (focusId) grid.querySelector(`[data-station="${focusId}"]`)?.focus();
}
search.addEventListener("input", () => render());
for (const button of filters) {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filters.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
    render();
  });
}
render();
