import { useFlightContext } from "../context/FlightContext";
import { AIRLINES, AIRPORTS } from "../data/mockFlights";
import "./FlightCard.css";

const STATUS_CFG = {
  "On Time":  { cls: "on-time",   icon: "✓" },
  "Boarding": { cls: "boarding",  icon: "⬆" },
  "Delayed":  { cls: "delayed",   icon: "⏱" },
  "Departed": { cls: "departed",  icon: "✈" },
  "Cancelled":{ cls: "cancelled", icon: "✕" },
};

function dur2str(m) {
  const h = Math.floor(m / 60);
  const min = m % 60;
  return h > 0 ? `${h}h ${min}m` : `${min}m`;
}

export default function FlightCard({ flight: f, isCheapest, isFastest }) {
  const { selectFlight } = useFlightContext();
  const airline = AIRLINES[f.airline] || {};
  const status  = STATUS_CFG[f.status] || STATUS_CFG["On Time"];
  const from    = AIRPORTS[f.from] || {};
  const to      = AIRPORTS[f.to]   || {};

  return (
    <article className={`flight-card ${f.status === "Cancelled" ? "cancelled-card" : ""}`}
      onClick={() => selectFlight(f)}>

      {/* Badges row */}
      {(isCheapest || isFastest) && (
        <div className="card-badges">
          {isCheapest && <span className="badge cheapest">Cheapest</span>}
          {isFastest  && <span className="badge fastest">Fastest</span>}
        </div>
      )}

      <div className="card-body">
        {/* Left — airline */}
        <div className="card-airline">
          <div className="airline-logo" style={{ background: airline.color }}>
            <span>{f.airline}</span>
          </div>
          <span className="airline-nm">{airline.name}</span>
          <span className="flt-num">{f.flightNumber}</span>
          <span className="flt-aircraft">{f.aircraft}</span>
        </div>

        {/* Centre — route */}
        <div className="card-route">
          <div className="route-col">
            <span className="route-time">{f.departure}</span>
            <span className="route-iata">{f.from}</span>
            <span className="route-city">{from.city}</span>
          </div>

          <div className="route-mid">
            <span className="route-dur">{dur2str(f.duration)}</span>
            <div className="route-line-wrap">
              <span className="route-dot-sm" />
              <div className="route-hr" />
              <span className="route-plane-ico">✈</span>
              <div className="route-hr" />
              <span className="route-dot-sm" />
            </div>
            <span className="route-nonstop">Non-stop</span>
          </div>

          <div className="route-col right">
            <span className="route-time">{f.arrival}</span>
            <span className="route-iata">{f.to}</span>
            <span className="route-city">{to.city}</span>
          </div>
        </div>

        {/* Right — price + status */}
        <div className="card-right">
          <span className={`status-tag ${status.cls}`}>{status.icon} {f.status}</span>
          <div className="price-wrap">
            <span className="price-main">₹{f.price.toLocaleString("en-IN")}</span>
            <span className="price-tax">incl. taxes & fees</span>
          </div>
          <span className="price-base">Base: ₹{f.baseFare.toLocaleString("en-IN")}</span>
        </div>
      </div>

      {/* Tags row */}
      <div className="card-tags">
        {f.delay > 0 && <span className="tag delay-tag">⏱ +{f.delay} min delay</span>}
        <span className={`tag ${f.refundable ? "refund-yes" : "refund-no"}`}>
          {f.refundable ? "✓ Refundable" : "✕ Non-refundable"}
        </span>
        <span className={`tag ${f.meal ? "meal-yes" : "meal-no"}`}>
          {f.meal ? "🍽 Meal" : "🚫 No meal"}
        </span>
        <span className="tag">🧳 {f.baggage}</span>
        {f.flightClass === "Business" && <span className="tag biz-tag">💼 Business</span>}
        <span className="tag seats-tag">
          {f.seats <= 5 ? `🔴 Only ${f.seats} left` : `${f.seats} seats`}
        </span>
      </div>
    </article>
  );
}
