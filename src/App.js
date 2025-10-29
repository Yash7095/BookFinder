import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import Results from "./components/Results";
import "./App.css";
import useNetworkStatus from "./useNetworkStatus";

const App = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const isOnline = useNetworkStatus();

  const handleSearch = async () => {
    if (!isOnline) {
      alert("No Internet Connection! Please check your Wi-Fi.");
      return;
    }
    if (!query.trim()) return;
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `https://openlibrary.org/search.json?title=${query}`
      );
      const data = await response.json();

      setResults(data.docs || []);
    } catch (err) {
      setError("Failed to fetch data. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <h1>Book Finder</h1>
      <SearchBar
        query={query}
        setQuery={setQuery}
        handleSearch={handleSearch}
      />
      {!isOnline && (
        <div
          style={{
            background: "#ffcccc",
            textAlign: "center",
            padding: "10px",
          }}
        >
          You're offline. Some features may not work.
        </div>
      )}

      {loading ? (
        <p className="message">Loading...</p>
      ) : error ? (
        <p className="error">{error}</p>
      ) : (
        <Results results={results} />
      )}
    </div>
  );
};

export default App;
