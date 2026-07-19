import { useFlightContext } from "../context/FlightContext";
import { AIRLINES, AIRPORTS } from "../data/mockFlights";
import "./FlightDetails.css";

function Row({ icon, label, value, highlight }) {
  return (
    <div className="d-row">
      <span className="d-icon">{icon}</span>
      <span className="d-label">{label}</span>
      <span className={`d-val ${highlight ? "highlight" : ""}`}>{value}</span>
    </div>
  );
}

export default function FlightDetails() {
  const { selectedFlight: f, clearSelection } = useFlightContext();
  if (!f) return null;

  const airline = AIRLINES[f.airline] || {};
  const from    = AIRPORTS[f.from]   || {};
  const to      = AIRPORTS[f.to]     || {};
  const durH    = Math.floor(f.duration / 60);
  const durM    = f.duration % 60;

  return (
    <div className="modal-overlay" onClick={clearSelection}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button className="modal-x" onClick={clearSelection}>✕</button>

        {/* Hero */}
        <div className="modal-hero">
          <div className="modal-logo" style={{ background: airline.color }}>{f.airline}</div>
          <div className="modal-hero-info">
            <h2 className="modal-fn">{f.flightNumber}</h2>
            <p className="modal-sub">{airline.name} · {f.aircraft} · {f.flightClass}</p>
          </div>
          <span className={`modal-status ${f.status.toLowerCase().replace(" ","-")}`}>{f.status}</span>
        </div>

        {/* Route */}
        <div className="modal-route">
          <div className="modal-apt">
            <span className="modal-t">{f.departure}</span>
            <span className="modal-iata">{f.from}</span>
            <span className="modal-city">{from.city}</span>
            <span className="modal-apt-name">{from.name}</span>
            <span className="modal-terminal">Terminal {f.terminalFrom} · Gate {f.gate}</span>
          </div>

          <div className="modal-mid">
            <div className="modal-dur">{durH > 0 ? `${durH}h ` : ""}{durM}m</div>
            <div className="modal-track">
              <span className="track-dot" /><div className="track-line" />
              <span className="track-plane">✈</span>
              <div className="track-line" /><span className="track-dot" />
            </div>
            <div className="modal-nonstop">Non-stop</div>
          </div>

          <div className="modal-apt right">
            <span className="modal-t">{f.arrival}</span>
            <span className="modal-iata">{f.to}</span>
            <span className="modal-city">{to.city}</span>
            <span className="modal-apt-name">{to.name}</span>
            <span className="modal-terminal">Terminal {f.terminalTo}</span>
          </div>
        </div>

        {f.delay > 0 && (
          <div className="modal-delay">⏱ Delayed by <strong>{f.delay} minutes</strong> — new departure {f.departure}</div>
        )}

        {/* Two column details */}
        <div className="modal-cols">
          <div className="modal-col">
            <h4>Flight Details</h4>
            <Row icon="🏢" label="Terminal (Dep.)" value={`T${f.terminalFrom}`} />
            <Row icon="🚪" label="Gate"             value={f.gate} />
            <Row icon="✈"  label="Aircraft"         value={f.aircraft} />
            <Row icon="🎒" label="Baggage"           value={f.baggage} />
            <Row icon="💺" label="Class"             value={f.flightClass} />
            <Row icon="💺" label="Seats left"        value={f.seats}
              highlight={f.seats <= 5} />
          </div>
          <div className="modal-col">
            <h4>Fare Breakdown</h4>
            <Row icon="💰" label="Base fare"   value={`₹${f.baseFare.toLocaleString("en-IN")}`} />
            <Row icon="🏛"  label="Taxes & fees" value={`₹${f.taxes.toLocaleString("en-IN")}`} />
            <div className="fare-divider" />
            <Row icon="💳" label="Total fare"  value={`₹${f.price.toLocaleString("en-IN")}`} highlight />
            <Row icon={f.refundable ? "✓" : "✕"} label="Refundable"
              value={f.refundable ? "Yes" : "No"} highlight={f.refundable} />
            <Row icon={f.meal ? "🍽" : "🚫"} label="Meal"
              value={f.meal ? "Included" : "Not included"} />
          </div>
        </div>

        {/* Footer */}
        <div className="modal-footer">
          <div className="modal-total">
            <span className="modal-total-label">Total per person</span>
            <span className="modal-total-price">₹{f.price.toLocaleString("en-IN")}</span>
          </div>
          <div className="modal-btns">
            <button className="btn-back" onClick={clearSelection}>Back</button>
            <button
              className={`btn-book ${f.status === "Cancelled" ? "btn-disabled" : ""}`}
              disabled={f.status === "Cancelled"}>
              {f.status === "Cancelled" ? "Unavailable" : "Book Now →"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
