import React from "react";
import ResultCard from "./ResultCard";

const Results = ({ results }) => {
  if (!results.length) {
    return (
      <p className="no-results">No books found. Try searching something else.</p>
    );
  }

  return (
    <div className="results-container">
      {results.map((book, index) => (
        <ResultCard key={index} book={book} />
      ))}
    </div>
  );
};

export default Results;
