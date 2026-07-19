export const AIRPORTS = {
  BLR: { code: "BLR", icao: "VOBL", name: "Kempegowda Intl Airport", city: "Bengaluru", state: "Karnataka", terminal: "T1 / T2" },
  MAA: { code: "MAA", icao: "VOMM", name: "Chennai Intl Airport",     city: "Chennai",   state: "Tamil Nadu",   terminal: "T1 / T2 / T4" },
  DEL: { code: "DEL", icao: "VIDP", name: "Indira Gandhi Intl Airport",city: "New Delhi", state: "Delhi",        terminal: "T1 / T2 / T3" },
  BOM: { code: "BOM", icao: "VABB", name: "CSMI Airport",              city: "Mumbai",    state: "Maharashtra",  terminal: "T1 / T2" },
  HYD: { code: "HYD", icao: "VOHS", name: "Rajiv Gandhi Intl Airport", city: "Hyderabad", state: "Telangana",   terminal: "T1" },
  CCU: { code: "CCU", icao: "VECC", name: "NSCB Intl Airport",         city: "Kolkata",   state: "West Bengal",  terminal: "T1 / T2" },
  COK: { code: "COK", icao: "VOCI", name: "Cochin Intl Airport",       city: "Kochi",     state: "Kerala",       terminal: "T1 / T3" },
  PNQ: { code: "PNQ", icao: "VAPO", name: "Pune Airport",              city: "Pune",      state: "Maharashtra",  terminal: "T1" },
  AMD: { code: "AMD", icao: "VAAH", name: "SVP Intl Airport",          city: "Ahmedabad", state: "Gujarat",      terminal: "T1 / T2" },
  GOI: { code: "GOI", icao: "VAGO", name: "Mopa Intl Airport",         city: "Goa",       state: "Goa",          terminal: "T1" },
};

export const AIRLINES = {
  "6E": { code: "6E", name: "IndiGo",    color: "#1a2b6b", textColor: "#fff" },
  AI:   { code: "AI", name: "Air India", color: "#c62828", textColor: "#fff" },
  SG:   { code: "SG", name: "SpiceJet",  color: "#c62828", textColor: "#ffd700" },
  UK:   { code: "UK", name: "Vistara",   color: "#4a0080", textColor: "#d4af37" },
  G8:   { code: "G8", name: "Go First",  color: "#e65100", textColor: "#fff" },
  QP:   { code: "QP", name: "Akasa Air", color: "#bf360c", textColor: "#fff" },
};

export const AIRLINE_INITIALS = {
  "6E": "6E", AI: "AI", SG: "SG", UK: "UK", G8: "G8", QP: "QP",
};

function mins2time(totalMins) {
  const h = Math.floor(totalMins / 60) % 24;
  const m = totalMins % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function parseTime(t) {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}

const BASE_SLOTS = [
  "05:15", "06:00", "06:45", "07:20", "08:05", "08:50",
  "09:30", "10:15", "11:00", "11:50", "12:30", "13:15",
  "14:00", "14:50", "15:30", "16:20", "17:05", "17:50",
  "18:30", "19:15", "20:00", "20:45", "21:30", "22:15",
];

const STATUSES = [
  "On Time", "On Time", "On Time", "On Time",
  "Boarding", "Delayed", "Departed", "Cancelled",
];

const AIRCRAFT_TYPES = ["Airbus A320", "Boeing 737-800", "Airbus A321", "Boeing 737 MAX", "ATR 72-600", "Airbus A319"];

const ROUTES = [
  { from:"BLR", to:"MAA", dur:65,  baseFare:2499  },
  { from:"MAA", to:"BLR", dur:65,  baseFare:2599  },
  { from:"BLR", to:"DEL", dur:155, baseFare:4999  },
  { from:"DEL", to:"BLR", dur:160, baseFare:5299  },
  { from:"BLR", to:"BOM", dur:100, baseFare:3899  },
  { from:"BOM", to:"BLR", dur:100, baseFare:4099  },
  { from:"BLR", to:"HYD", dur:55,  baseFare:2299  },
  { from:"HYD", to:"BLR", dur:55,  baseFare:2399  },
  { from:"BLR", to:"COK", dur:75,  baseFare:2899  },
  { from:"COK", to:"BLR", dur:75,  baseFare:2999  },
  { from:"BLR", to:"CCU", dur:175, baseFare:5599  },
  { from:"DEL", to:"BOM", dur:125, baseFare:4599  },
  { from:"BOM", to:"DEL", dur:130, baseFare:4799  },
  { from:"DEL", to:"CCU", dur:130, baseFare:4399  },
  { from:"BOM", to:"GOI", dur:65,  baseFare:2999  },
  { from:"GOI", to:"BOM", dur:65,  baseFare:3099  },
  { from:"HYD", to:"MAA", dur:70,  baseFare:2599  },
  { from:"MAA", to:"HYD", dur:70,  baseFare:2699  },
  { from:"MAA", to:"DEL", dur:160, baseFare:5199  },
  { from:"DEL", to:"AMD", dur:90,  baseFare:3399  },
  { from:"AMD", to:"DEL", dur:90,  baseFare:3499  },
  { from:"BOM", to:"COK", dur:90,  baseFare:3599  },
  { from:"PNQ", to:"DEL", dur:120, baseFare:4299  },
  { from:"DEL", to:"PNQ", dur:120, baseFare:4199  },
  { from:"HYD", to:"BOM", dur:90,  baseFare:3699  },
  { from:"BOM", to:"HYD", dur:90,  baseFare:3799  },
];

const TAX_RATE = 0.18;

let _seed = 7;
function seededRand(n) { _seed = (_seed * 1103515245 + 12345) & 0x7fffffff; return _seed % n; }

export function generateFlights() {
  _seed = 7;
  const flights = [];
  const airlineCodes = Object.keys(AIRLINES);

  ROUTES.forEach((route, ri) => {
    const slotCount = route.dur <= 80 ? 8 : 6;
    const slots = BASE_SLOTS.slice(0, slotCount);

    slots.forEach((dep, si) => {
      const idx = ri * 10 + si;
      const airlineCode = airlineCodes[idx % airlineCodes.length];
      const flightNum = `${airlineCode}${100 + ((idx * 17 + ri * 3) % 900)}`;
      const status = STATUSES[idx % STATUSES.length];
      const delay = status === "Delayed" ? 20 + seededRand(40) : 0;

      const surgeMultiplier = 1 + (idx % 5) * 0.08;
      const baseFare = Math.round(route.baseFare * surgeMultiplier / 100) * 100;
      const taxes = Math.round(baseFare * TAX_RATE / 10) * 10;
      const totalFare = baseFare + taxes;

      const meal = airlineCode === "AI" || airlineCode === "UK" || (idx % 4 === 0);
      const refundable = airlineCode === "AI" || airlineCode === "UK" || idx % 3 === 0;
      const flightClass = idx % 6 === 0 ? "Business" : "Economy";
      const seats = Math.max(1, 60 - seededRand(55));
      const aircraft = AIRCRAFT_TYPES[idx % AIRCRAFT_TYPES.length];

      const fromAirport = AIRPORTS[route.from];
      const toAirport = AIRPORTS[route.to];
      const terminalFrom = fromAirport?.terminal?.split(" / ")[idx % 2] || "T1";
      const terminalTo = toAirport?.terminal?.split(" / ")[idx % 2] || "T1";
      const gate = `${String.fromCharCode(65 + (idx % 5))}${10 + (idx % 20)}`;

      const arrivalMins = parseTime(dep) + route.dur + delay;
      const arrival = mins2time(arrivalMins);

      const timeSlot =
        parseTime(dep) < 360  ? "Early Morning (12am-6am)" :
        parseTime(dep) < 720  ? "Morning (6am-12pm)" :
        parseTime(dep) < 1080 ? "Afternoon (12pm-6pm)" :
                                 "Evening (6pm-12am)";

      flights.push({
        id: `FL${String(idx).padStart(4, "0")}`,
        flightNumber: flightNum,
        airline: airlineCode,
        airlineName: AIRLINES[airlineCode].name,
        from: route.from,
        to: route.to,
        departure: dep,
        arrival,
        duration: route.dur,
        delay,
        status,
        baseFare,
        taxes,
        price: totalFare,
        seats,
        aircraft,
        terminalFrom,
        terminalTo,
        gate,
        meal,
        refundable,
        flightClass,
        stops: 0,
        timeSlot,
        baggage: flightClass === "Business" ? "30 kg" : (meal ? "20 kg" : "15 kg"),
      });
    });
  });

  return flights;
}

export const ALL_FLIGHTS = generateFlights();
