import { useEffect } from "react";
import { FlightProvider, useFlightContext } from "./context/FlightContext";
import Header from "./components/Header";
import FlightSearch from "./components/FlightSearch";
import Dashboard from "./components/Dashboard";
import FlightList from "./components/FlightList";
import FlightDetails from "./components/FlightDetails";
import "./App.css";

function AppContent() {
  const { loadFlights } = useFlightContext();

  useEffect(() => {
    loadFlights();
  }, [loadFlights]);

  return (
    <div className="app-shell">
      <Header />
      <main className="app-main">
        <FlightSearch />
        <Dashboard />
        <FlightList />
      </main>
      <FlightDetails />
    </div>
  );
}

export default function App() {
  return (
    <FlightProvider>
      <AppContent />
    </FlightProvider>
  );
}
