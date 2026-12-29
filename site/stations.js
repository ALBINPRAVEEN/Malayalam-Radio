export const stations = [
  { id: "mango", name: "Radio Mango", frequency: "91.9 FM", location: "Kerala, India", region: "kerala", type: "Entertainment", initials: "M", color: "mango", url: "https://www.radiomango.fm/home.html" },
  { id: "mediavillage", name: "Radio Media Village", frequency: "90.8 FM", location: "Changanassery, Kerala", region: "kerala", type: "Community radio", initials: "MV", color: "teal", player: { url: "https://tunein.com/embed/player/s277799/?background=dark", provider: "tunein" }, url: "https://linktr.ee/radiomediavillage90.8" },
  { id: "macfast", name: "Radio MACFAST", frequency: "90.4 FM", location: "Tiruvalla, Kerala", region: "kerala", type: "Community radio", initials: "MF", color: "blue", player: { url: "https://radiomacfast.org/listenlive", provider: "broadcaster" }, url: "https://radiomacfast.org/listenlive" },
  { id: "ahalia", name: "Ahalia FM", frequency: "90.4 FM", location: "Palakkad, Kerala", region: "kerala", type: "Community radio", initials: "A", color: "rose", player: { url: "https://tunein.com/embed/player/s342789/?background=dark", provider: "tunein" }, url: "https://ahaliafm.com/" },
  { id: "kochi", name: "Radio Kochi", frequency: "90 FM", location: "Kochi, Kerala", region: "kerala", type: "Community radio", initials: "K", color: "teal", url: "https://teresas.ac.in/radio-kochi-90-fm/" },
  { id: "suno", name: "Radio Suno", frequency: "91.7 FM", location: "Doha, Qatar", region: "gulf", type: "Entertainment", initials: "S", color: "mango", player: { url: "https://tunein.com/embed/player/s300828/?background=dark", provider: "tunein" }, url: "https://suno.qa/" },
  { id: "hit", name: "HIT 96.7", frequency: "96.7 FM", location: "Dubai, UAE", region: "gulf", type: "Entertainment", initials: "H", color: "blue", url: "https://www.hit967.ae/?listen=live" },
  { id: "mcr", name: "Malayalam Community Radio", frequency: "Online", location: "London, Ontario", region: "canada", type: "Community radio", initials: "MC", color: "rose", url: "https://mcradio.ca/" }
];

export function filterStations(items, query, filter, favorites) {
  const term = query.trim().toLowerCase();
  return items.filter(station => {
    const inCategory = filter === "all" || (filter === "favorites" ? favorites.includes(station.id) : station.region === filter);
    return inCategory && [station.name, station.frequency, station.location, station.type].join(" ").toLowerCase().includes(term);
  });
}
