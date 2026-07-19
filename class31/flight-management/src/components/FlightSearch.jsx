import { useState } from "react";
import { useFlightContext } from "../context/FlightContext";
import "./FlightSearch.css";

function todayStr() {
  return new Date().toISOString().split("T")[0];
}

export default function FlightSearch() {
  const { airports, searchFlights, clearResults, searching } = useFlightContext();
  const [form, setForm] = useState({ from: "BLR", to: "MAA", date: todayStr() });
  const [error, setError] = useState("");

  const airportList = Object.values(airports);

  // KEY FIX: whenever From/To changes, immediately wipe stale results
  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...form, [name]: value };
    setForm(updated);
    setError("");
    clearResults(updated); // <-- clears old results right away
  };

  const handleSwap = () => {
    const swapped = { ...form, from: form.to, to: form.from };
    setForm(swapped);
    clearResults(swapped);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!form.from || !form.to) { setError("Please select both airports."); return; }
    if (form.from === form.to) { setError("Departure and arrival cannot be the same."); return; }
    searchFlights(form);
  };

  const pickRoute = (from, to) => {
    const updated = { ...form, from, to };
    setForm(updated);
    setError("");
    clearResults(updated);
  };

  return (
    <section className="search-section">
      <div className="search-hero">
        <h2 className="search-hero-title">Where do you want to fly?</h2>
        <p className="search-hero-sub">Search IndiGo · Air India · SpiceJet · Vistara · Akasa · Go First</p>
      </div>

      <form className="search-card" onSubmit={handleSearch}>
        <div className="search-fields">

          <div className="airport-select-wrap">
            <label>FROM</label>
            <div className="airport-select-inner">
              <span className="airport-icon">🛫</span>
              <div className="airport-info">
                <span className="airport-iata">{form.from}</span>
                <select name="from" value={form.from} onChange={handleChange}>
                  {airportList.map((a) => (
                    <option key={a.code} value={a.code}>{a.city} ({a.code})</option>
                  ))}
                </select>
                <span className="airport-fullname">{airports[form.from]?.name}</span>
              </div>
            </div>
          </div>

          <button type="button" className="swap-btn" onClick={handleSwap} title="Swap airports">⇄</button>

          <div className="airport-select-wrap">
            <label>TO</label>
            <div className="airport-select-inner">
              <span className="airport-icon">🛬</span>
              <div className="airport-info">
                <span className="airport-iata">{form.to}</span>
                <select name="to" value={form.to} onChange={handleChange}>
                  {airportList.map((a) => (
                    <option key={a.code} value={a.code}>{a.city} ({a.code})</option>
                  ))}
                </select>
                <span className="airport-fullname">{airports[form.to]?.name}</span>
              </div>
            </div>
          </div>

          <div className="date-wrap">
            <label>DATE</label>
            <div className="airport-select-inner">
              <span className="airport-icon">📅</span>
              <div className="airport-info">
                <span className="airport-iata date-display">
                  {form.date ? new Date(form.date).toLocaleDateString("en-IN", { day:"numeric", month:"short" }) : "—"}
                </span>
                <input type="date" name="date" value={form.date} min={todayStr()} onChange={handleChange} />
                <span className="airport-fullname">
                  {form.date ? new Date(form.date).toLocaleDateString("en-IN", { weekday:"long", year:"numeric" }) : "Select date"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {error && <p className="search-error">⚠ {error}</p>}

        <div className="search-actions">
          <button type="submit" className="search-btn" disabled={searching}>
            {searching
              ? <><span className="btn-spinner" /> Searching…</>
              : "🔍  Search Flights"
            }
          </button>
        </div>
      </form>

      <div className="popular-routes">
        <span className="popular-label">Popular routes:</span>
        {[["BLR","MAA"],["DEL","BOM"],["BLR","HYD"],["BOM","GOI"],["HYD","MAA"],["CCU","BLR"]].map(([f, t]) => (
          <button key={`${f}-${t}`} className={`route-chip ${form.from===f && form.to===t ? "active" : ""}`}
            onClick={() => pickRoute(f, t)}>
            {f} → {t}
          </button>
        ))}
      </div>
    </section>
  );
}
