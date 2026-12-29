export const stations = [
  {
    "id": "kochi",
    "name": "Radio Kochi",
    "frequency": "90 FM",
    "location": "Kochi, Kerala",
    "region": "kerala",
    "type": "Community radio",
    "initials": "K",
    "color": "teal",
    "url": "https://www.radiokochi.com/",
    "stream": "https://d3caeelfr0kslf.cloudfront.net/radiokochi.m3u8"
  },
  {
    "id": "digital",
    "name": "Radio Digital Malayali",
    "frequency": "Online",
    "location": "Kerala, India",
    "region": "kerala",
    "type": "Entertainment",
    "initials": "DM",
    "color": "mango",
    "url": "https://radio.digitalmalayali.in/",
    "stream": "https://radio.digitalmalayali.in/listen/stream/radio.mp3"
  },
  {
    "id": "news",
    "name": "News Radio Malayalam",
    "frequency": "Online",
    "location": "Kerala, India",
    "region": "kerala",
    "type": "News & talk",
    "initials": "N",
    "color": "blue",
    "url": "https://newsradio.live/ml/",
    "stream": "https://a1.asurahosting.com/listen/news_radio_malayalam/radio.mp3"
  },
  {
    "id": "malayalam",
    "name": "Radio Malayalam",
    "frequency": "Online",
    "location": "Malayalam Mission, Kerala",
    "region": "kerala",
    "type": "Culture & language",
    "initials": "M",
    "color": "rose",
    "url": "https://www.radiomalayalam.in/",
    "stream": "https://radiomalayalamfm.com/radio/8000/radio.mp3"
  },
  {
    "id": "malabar",
    "name": "Radio Malabar",
    "frequency": "Online",
    "location": "Kerala, India",
    "region": "kerala",
    "type": "Entertainment",
    "initials": "RM",
    "color": "mango",
    "url": "https://www.radiomalabar.in/",
    "stream": "https://d98pmgd7by0qx.cloudfront.net/radiomalabar.m3u8"
  },
  {
    "id": "akashvani",
    "name": "Akashvani Kozhikode Real FM",
    "frequency": "Online",
    "location": "Kozhikode, Kerala",
    "region": "kerala",
    "type": "Public radio",
    "initials": "AK",
    "color": "teal",
    "url": "https://akashvani.gov.in/radio/live.php",
    "stream": "https://radio.wavespb.com/live/b69c296065db7627/b69c296065db7627.m3u8"
  },
  {
    "id": "livefm",
    "name": "Live FM",
    "frequency": "Online",
    "location": "Bahrain",
    "region": "gulf",
    "type": "Entertainment",
    "initials": "L",
    "color": "blue",
    "url": "https://www.livefm.bh/",
    "stream": "https://stream.aiir.com/dbv0rxpwp6ytv"
  },
  {
    "id": "kaathoram",
    "name": "Kaathoram Live",
    "frequency": "Online",
    "location": "Canada",
    "region": "canada",
    "type": "Infotainment",
    "initials": "KL",
    "color": "rose",
    "url": "https://kaathoramlive.com/",
    "stream": "https://c30.radioboss.fm/stream/560"
  }
];

export function filterStations(items, query, filter, favorites) {
  const term = query.trim().toLowerCase();
  return items.filter(station => {
    const inCategory = filter === "all" || (filter === "favorites" ? favorites.includes(station.id) : station.region === filter);
    return inCategory && [station.name, station.frequency, station.location, station.type].join(" ").toLowerCase().includes(term);
  });
}
