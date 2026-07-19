import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      <div className="header-brand">
        <span className="header-icon">✈</span>
        <div>
          <h1 className="header-title">SkyTrack</h1>
          <p className="header-subtitle">Flight Management System</p>
        </div>
      </div>
      <nav className="header-nav">
        <span className="nav-item active">Search Flights</span>
        <span className="nav-item">My Bookings</span>
        <span className="nav-item">Flight Status</span>
      </nav>
      <div className="header-right">
        <span className="india-tag">🇮🇳 Indian Routes</span>
      </div>
    </header>
  );
}
