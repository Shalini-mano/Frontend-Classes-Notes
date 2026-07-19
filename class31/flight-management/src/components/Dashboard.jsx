import { useFlightContext } from "../context/FlightContext";
import { AIRLINES } from "../data/mockFlights";
import "./Dashboard.css";

export default function Dashboard() {
  const { flights, hasSearched, filteredFlights } = useFlightContext();

  const source = hasSearched ? filteredFlights : flights;
  if (source.length === 0) return null;

  const byAirline = Object.entries(
    source.reduce((acc, f) => { acc[f.airline] = (acc[f.airline] || 0) + 1; return acc; }, {})
  ).sort((a, b) => b[1] - a[1]).slice(0, 6);

  const byStatus = source.reduce((acc, f) => { acc[f.status] = (acc[f.status] || 0) + 1; return acc; }, {});

  const minPrice = Math.min(...source.map((f) => f.price));
  const maxPrice = Math.max(...source.map((f) => f.price));
  const avgPrice = Math.round(source.reduce((s, f) => s + f.price, 0) / source.length);

  const maxCount = byAirline[0]?.[1] || 1;

  return (
    <section className="dashboard">
      <h2 className="dash-title">📊 Flight Analytics</h2>
      <div className="dash-grid">

        <div className="dash-card kpi-row">
          {[
            { icon: "✈", label: "Flights", val: source.length },
            { icon: "💰", label: "From", val: `₹${minPrice.toLocaleString("en-IN")}` },
            { icon: "📊", label: "Avg Fare", val: `₹${avgPrice.toLocaleString("en-IN")}` },
            { icon: "💎", label: "Up to", val: `₹${maxPrice.toLocaleString("en-IN")}` },
          ].map(({ icon, label, val }) => (
            <div key={label} className="kpi-item">
              <span className="kpi-icon">{icon}</span>
              <span className="kpi-val">{val}</span>
              <span className="kpi-label">{label}</span>
            </div>
          ))}
        </div>

        <div className="dash-card">
          <h3 className="chart-label">Airlines</h3>
          <div className="bar-chart">
            {byAirline.map(([code, count]) => {
              const airline = AIRLINES[code];
              return (
                <div key={code} className="bar-row">
                  <div className="bar-airline-dot" style={{ background: airline?.color }} />
                  <span className="bar-label">{airline?.name || code}</span>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ width: `${(count / maxCount) * 100}%`, background: airline?.color || "#38bdf8" }} />
                  </div>
                  <span className="bar-count">{count}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="dash-card">
          <h3 className="chart-label">Status Breakdown</h3>
          <div className="status-grid">
            {Object.entries(byStatus).map(([status, count]) => {
              const colorMap = {
                "On Time": "#4ade80", "Boarding": "#38bdf8",
                "Delayed": "#fbbf24", "Departed": "#818cf8", "Cancelled": "#f87171",
              };
              const pct = Math.round((count / source.length) * 100);
              return (
                <div key={status} className="status-item">
                  <div className="status-circle" style={{ "--c": colorMap[status] || "#64748b", "--p": pct }}>
                    <span className="status-pct">{pct}%</span>
                  </div>
                  <span className="status-name">{status}</span>
                  <span className="status-count">{count}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
