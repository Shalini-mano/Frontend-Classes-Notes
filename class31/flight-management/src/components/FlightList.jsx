import { useFlightContext } from "../context/FlightContext";
import { AIRPORTS } from "../data/mockFlights";
import FlightCard from "./FlightCard";
import FlightFilters from "./FlightFilters";
import "./FlightList.css";

const SORT_OPTIONS = [
  { key: "price",     label: "Cheapest" },
  { key: "duration",  label: "Fastest"  },
  { key: "departure", label: "Earliest departure" },
  { key: "arrival",   label: "Earliest arrival"   },
];

export default function FlightList() {
  const { filteredFlights, searching, hasSearched, searchQuery, sortBy, setSort, _rawResults = [] } = useFlightContext();

  if (searching) {
    return (
      <div className="state-box">
        <div className="loader" />
        <p>Finding the best flights for you…</p>
      </div>
    );
  }

  if (!hasSearched) {
    return (
      <div className="state-box empty-state">
        <div className="state-plane">✈</div>
        <h3>Search for flights above</h3>
        <p>Select your departure and arrival cities, then click Search.</p>
        <div className="quick-links">
          <span>Try:</span>
          <strong>Bengaluru → Chennai</strong>
          <strong>Delhi → Mumbai</strong>
          <strong>Hyderabad → Goa</strong>
        </div>
      </div>
    );
  }

  const from = AIRPORTS[searchQuery?.from];
  const to   = AIRPORTS[searchQuery?.to];

  if (_rawResults.length === 0) {
    return (
      <div className="state-box">
        <div className="state-plane">😕</div>
        <h3>No flights found</h3>
        <p>No flights from <strong>{from?.city}</strong> to <strong>{to?.city}</strong>.</p>
      </div>
    );
  }

  const cheapestId = [...filteredFlights].sort((a, b) => a.price - b.price)[0]?.id;
  const fastestId  = [...filteredFlights].sort((a, b) => a.duration - b.duration)[0]?.id;

  return (
    <section className="results-section">
      {/* Sort bar */}
      <div className="sort-bar">
        <span className="sort-label">Sort by:</span>
        {SORT_OPTIONS.map((opt) => (
          <button
            key={opt.key}
            className={`sort-btn ${sortBy === opt.key ? "active" : ""}`}
            onClick={() => setSort(opt.key)}
          >
            {opt.label}
          </button>
        ))}
        <span className="result-count">
          {filteredFlights.length === _rawResults.length
            ? `${filteredFlights.length} flights`
            : `${filteredFlights.length} of ${_rawResults.length} flights`}
        </span>
      </div>

      <div className="results-layout">
        <FlightFilters />

        <div className="flight-list-col">
          <div className="route-heading">
            <h2>{from?.city} <span className="arrow">→</span> {to?.city}</h2>
            <span className="date-chip">{searchQuery?.date}</span>
          </div>

          {filteredFlights.length === 0 ? (
            <div className="no-filter-match">
              <p>No flights match the current filters.</p>
              <p className="hint">Try removing some filters.</p>
            </div>
          ) : (
            <div className="flight-list">
              {filteredFlights.map((f) => (
                <FlightCard
                  key={f.id}
                  flight={f}
                  isCheapest={f.id === cheapestId}
                  isFastest={f.id === fastestId}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
