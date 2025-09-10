import React from "react";
import type { Film } from "../types";
import StarRating from "./StarRating";

interface FilmCardProps {
  film: Film;
}

const FilmCard: React.FC<FilmCardProps> = ({ film }) => {
  return (
    <div className="film-card">
      <div className="film-poster" aria-hidden>
        {/* Заглушка — можно заменить картинкой */}
        <div className="poster-placeholder">{film.title.charAt(0)}</div>
      </div>
      <div className="film-body">
        <h3 className="film-title">{film.title} <span className="film-year">({film.year})</span></h3>
        <p className="film-genres">{film.genres?.join(", ")}</p>
        <StarRating value={film.rating} />
        {film.description && <p className="film-desc">{film.description}</p>}
      </div>
    </div>
  );
};

export default FilmCard;
