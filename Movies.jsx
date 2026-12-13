import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Movies() {
  return (
    <>
      <Navbar />

      <main className="page">
        <section className="content-card">
          <h1>Choose a Category</h1>

          <p className="muted">
            Select the type of movies you want to discover.
          </p>

          <div className="category-list">
            <Link to="/recommendations/Popular%20Movies">
              <span>🔥</span>
              <div>
                <strong>Popular Movies</strong>
                <small>Popular and famous movies</small>
              </div>
              <b>›</b>
            </Link>

            <Link to="/recommendations/Romance">
              <span>💗</span>
              <div>
                <strong>Romance</strong>
                <small>Love stories and romance</small>
              </div>
              <b>›</b>
            </Link>

            <Link to="/recommendations/Comedy">
              <span>😂</span>
              <div>
                <strong>Comedy</strong>
                <small>Funny movies</small>
              </div>
              <b>›</b>
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}