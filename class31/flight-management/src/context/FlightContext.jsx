import { createContext, useContext, useReducer, useCallback } from "react";
import { ALL_FLIGHTS, AIRPORTS } from "../data/mockFlights";

const FlightContext = createContext(null);

const initialState = {
  flights: [],
  filteredFlights: [],
  selectedFlight: null,
  loading: false,
  searching: false,
  hasSearched: false,
  searchQuery: { from: "BLR", to: "MAA", date: "" },
  sortBy: "price",
  filters: { airlines: [], timeSlot: "", refundable: false, meal: false },
};

function applySort(list, sortBy) {
  const copy = [...list];
  if (sortBy === "price")     return copy.sort((a, b) => a.price - b.price);
  if (sortBy === "duration")  return copy.sort((a, b) => a.duration - b.duration);
  if (sortBy === "departure") return copy.sort((a, b) => a.departure.localeCompare(b.departure));
  if (sortBy === "arrival")   return copy.sort((a, b) => a.arrival.localeCompare(b.arrival));
  return copy;
}

function applyFilters(list, filters) {
  return list.filter((f) => {
    if (filters.airlines.length && !filters.airlines.includes(f.airline)) return false;
    if (filters.timeSlot && f.timeSlot !== filters.timeSlot) return false;
    if (filters.refundable && !f.refundable) return false;
    if (filters.meal && !f.meal) return false;
    return true;
  });
}

function flightReducer(state, action) {
  switch (action.type) {

    case "LOAD_FLIGHTS":
      return { ...state, loading: false, flights: action.payload };

    case "SEARCH_START":
      return { ...state, searching: true, hasSearched: false, filteredFlights: [] };

    case "SEARCH_DONE": {
      const raw = action.payload;
      const filtered = applyFilters(raw, state.filters);
      const sorted = applySort(filtered, state.sortBy);
      return {
        ...state,
        searching: false,
        hasSearched: true,
        searchQuery: action.query,
        filteredFlights: sorted,
        _rawResults: raw,
      };
    }

    case "CLEAR_RESULTS":
      return {
        ...state,
        hasSearched: false,
        filteredFlights: [],
        _rawResults: [],
        searchQuery: action.query || state.searchQuery,
      };

    case "SET_SORT": {
      const sorted = applySort(applyFilters(state._rawResults || [], state.filters), action.payload);
      return { ...state, sortBy: action.payload, filteredFlights: sorted };
    }

    case "SET_FILTERS": {
      const newFilters = { ...state.filters, ...action.payload };
      const filtered = applyFilters(state._rawResults || [], newFilters);
      const sorted = applySort(filtered, state.sortBy);
      return { ...state, filters: newFilters, filteredFlights: sorted };
    }

    case "RESET_FILTERS": {
      const resetF = { airlines: [], timeSlot: "", refundable: false, meal: false };
      const sorted = applySort(state._rawResults || [], state.sortBy);
      return { ...state, filters: resetF, filteredFlights: sorted };
    }

    case "SELECT_FLIGHT":
      return { ...state, selectedFlight: action.payload };

    case "CLEAR_SELECTION":
      return { ...state, selectedFlight: null };

    default:
      return state;
  }
}

export function FlightProvider({ children }) {
  const [state, dispatch] = useReducer(flightReducer, initialState);

  // Load all flights once on mount (simulate API call)
  const loadFlights = useCallback(() => {
    setTimeout(() => {
      dispatch({ type: "LOAD_FLIGHTS", payload: ALL_FLIGHTS });
    }, 300);
  }, []);

  // Search: filter by route, brief loading animation so result swap is obvious
  const searchFlights = useCallback((query) => {
    dispatch({ type: "SEARCH_START" });
    setTimeout(() => {
      const raw = ALL_FLIGHTS.filter(
        (f) => (!query.from || f.from === query.from) && (!query.to || f.to === query.to)
      );
      dispatch({ type: "SEARCH_DONE", payload: raw, query });
    }, 500);
  }, []);

  // Called whenever the user changes From/To — immediately wipes stale results
  const clearResults = useCallback((partialQuery) => {
    dispatch({ type: "CLEAR_RESULTS", query: partialQuery });
  }, []);

  const setSort = useCallback((sortBy) => dispatch({ type: "SET_SORT", payload: sortBy }), []);
  const setFilters = useCallback((f) => dispatch({ type: "SET_FILTERS", payload: f }), []);
  const resetFilters = useCallback(() => dispatch({ type: "RESET_FILTERS" }), []);
  const selectFlight = useCallback((f) => dispatch({ type: "SELECT_FLIGHT", payload: f }), []);
  const clearSelection = useCallback(() => dispatch({ type: "CLEAR_SELECTION" }), []);

  return (
    <FlightContext.Provider value={{
      ...state,
      airports: AIRPORTS,
      loadFlights,
      searchFlights,
      clearResults,
      setSort,
      setFilters,
      resetFilters,
      selectFlight,
      clearSelection,
    }}>
      {children}
    </FlightContext.Provider>
  );
}

export function useFlightContext() {
  const ctx = useContext(FlightContext);
  if (!ctx) throw new Error("useFlightContext must be used inside FlightProvider");
  return ctx;
}
