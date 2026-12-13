import { useState } from "react";
import { useParams, Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import { movieData } from "../data/movieData";

const baseUrl = "https://image.tmdb.org/t/p/w500";

export default function Recommendations() {
  const { category } = useParams();

  const selectedCategory = decodeURIComponent(category);
  const movies = movieData[selectedCategory] || [];

  const [page, setPage] = useState(0);

  const pageMovies = movies.slice(page * 8, page * 8 + 8);
  const totalPages = Math.ceil(movies.length / 8);

  return (
    <>
      <Navbar />

      <main className="page movies-page">
        <h1>{selectedCategory}</h1>

        <div className="movie-grid">
          {pageMovies.map(([title, year, description, image]) => (
            <article className="movie-card" key={title}>
              <img
                src={`${baseUrl}/${image}`}
                alt={title}
                onError={(e) => {
                  e.currentTarget.src =
                    "https://placehold.co/500x750?text=Movie";
                }}
              />

              <div className="movie-info">
                <h3>{title}</h3>
                <span className="movie-year">{year}</span>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>

        {movies.length === 0 ? (
          <p>No movies found.</p>
        ) : (
          <div className="pagination">
            <button
              disabled={page === 0}
              onClick={() => setPage(page - 1)}
            >
              Previous
            </button>

            <strong>
              Page {page + 1} / {totalPages}
            </strong>

            <button
              disabled={page === totalPages - 1}
              onClick={() => setPage(page + 1)}
            >
              Next
            </button>
          </div>
        )}

        <Link className="back-link" to="/movies">
          ← Back to categories
        </Link>
      </main>
    </>
  );
}