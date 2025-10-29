import React from "react";

const SearchBar = ({ query, setQuery, handleSearch }) => {
  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Alex Search Here..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="search-input"
      />
      <button onClick={handleSearch} className="search-btn">
        Search
      </button>
    </div>
  );
};

export default SearchBar;
