import React from "react";
import type { Film } from "./types";
import FilmCard from "./components/FilmCard";

const sampleFilms: Film[] = [
  { id: 1, title: "The Shawshank Redemption", year: 1994, rating: 4.9, genres: ["Drama"], description: "Two imprisoned men bond over a number of years..." },
  { id: 2, title: "Inception", year: 2010, rating: 4.5, genres: ["Sci-Fi", "Thriller"], description: "A thief who steals corporate secrets..." },
  { id: 3, title: "The Godfather", year: 1972, rating: 4.8, genres: ["Crime", "Drama"] },
  { id: 4, title: "Parasite", year: 2019, rating: 4.3, genres: ["Drama", "Thriller"] },
];

const App: React.FC = () => {
  return (
    <div className="app">
      <h1>Рейтинг фильмов</h1>
      <div className="films-grid">
        {sampleFilms.map((f) => (
          <FilmCard key={f.id} film={f} />
        ))}
      </div>
    </div>
  );
};

export default App;
