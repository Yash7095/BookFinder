import React from "react";

const ResultCard = ({ book }) => {
  return (
    <div className="result-card">
      <h3>{book.title}</h3>
      <p>
        <strong>Author:</strong>{" "}
        {book.author_name ? book.author_name.join(", ") : "Unknown"}
      </p>
      <p>
        <strong>First Published:</strong> {book.first_publish_year || "N/A"}
      </p>
    </div>
  );
};

export default ResultCard;
