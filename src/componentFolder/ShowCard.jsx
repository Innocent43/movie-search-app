import React from "react";

function ShowCard({ show }) {
  return (
    <div className="card">
      <img src={show.image?.medium} alt={show.name} loading="lazy" />
      <h3>{show.name}</h3>
      <p>{show.rating.average}</p>
      <p>{show.genres.join(", ")}</p>
    </div>
  );
}

export default ShowCard;
