import { useFlightContext } from "../context/FlightContext";
import { AIRLINES } from "../data/mockFlights";
import "./FlightFilters.css";

const TIME_SLOTS = [
  "Early Morning (12am-6am)",
  "Morning (6am-12pm)",
  "Afternoon (12pm-6pm)",
  "Evening (6pm-12am)",
];

const TIME_ICONS = { "Early Morning (12am-6am)":"🌙", "Morning (6am-12pm)":"🌅", "Afternoon (12pm-6pm)":"☀️", "Evening (6pm-12am)":"🌆" };
const TIME_SHORT = { "Early Morning (12am-6am)":"Early\nMorning", "Morning (6am-12pm)":"Morning", "Afternoon (12pm-6pm)":"Afternoon", "Evening (6pm-12am)":"Evening" };

export default function FlightFilters() {
  const { filters, setFilters, resetFilters, _rawResults = [], filteredFlights, hasSearched } = useFlightContext();

  if (!hasSearched || _rawResults.length === 0) return null;

  const toggleAirline = (code) => {
    const next = filters.airlines.includes(code)
      ? filters.airlines.filter((c) => c !== code)
      : [...filters.airlines, code];
    setFilters({ airlines: next });
  };

  const toggleTimeSlot = (slot) => {
    setFilters({ timeSlot: filters.timeSlot === slot ? "" : slot });
  };

  // Count per airline in raw results
  const airlineCounts = _rawResults.reduce((acc, f) => { acc[f.airline] = (acc[f.airline] || 0) + 1; return acc; }, {});
  const activeAirlines = Object.keys(airlineCounts);

  const hasActiveFilters = filters.airlines.length > 0 || filters.timeSlot || filters.refundable || filters.meal;

  return (
    <aside className="filters-panel">
      <div className="filters-header">
        <span className="filters-title">Filters</span>
        {hasActiveFilters && (
          <button className="reset-filters-btn" onClick={resetFilters}>Clear all</button>
        )}
      </div>

      <div className="filter-group">
        <h4 className="filter-group-title">Departure Time</h4>
        <div className="time-slot-grid">
          {TIME_SLOTS.map((slot) => (
            <button
              key={slot}
              className={`time-slot-btn ${filters.timeSlot === slot ? "active" : ""}`}
              onClick={() => toggleTimeSlot(slot)}
            >
              <span>{TIME_ICONS[slot]}</span>
              <span className="time-slot-label">{TIME_SHORT[slot]}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <h4 className="filter-group-title">Airlines</h4>
        <div className="airline-filter-list">
          {activeAirlines.map((code) => {
            const airline = AIRLINES[code];
            const checked = filters.airlines.includes(code);
            return (
              <label key={code} className={`airline-filter-row ${checked ? "checked" : ""}`}>
                <input type="checkbox" checked={checked} onChange={() => toggleAirline(code)} />
                <span className="airline-dot" style={{ background: airline?.color }} />
                <span className="airline-filter-name">{airline?.name || code}</span>
                <span className="airline-filter-count">{airlineCounts[code]}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="filter-group">
        <h4 className="filter-group-title">Fare Type</h4>
        <label className="toggle-row">
          <input type="checkbox" checked={filters.refundable}
            onChange={() => setFilters({ refundable: !filters.refundable })} />
          <span className="toggle-label">Refundable only</span>
        </label>
        <label className="toggle-row">
          <input type="checkbox" checked={filters.meal}
            onChange={() => setFilters({ meal: !filters.meal })} />
          <span className="toggle-label">Meal included</span>
        </label>
      </div>

      <div className="filter-summary">
        Showing <strong>{filteredFlights.length}</strong> of {_rawResults.length} flights
      </div>
    </aside>
  );
}
