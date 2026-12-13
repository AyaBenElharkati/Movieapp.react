import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Welcome() {
  return (
    <>
      <Navbar />

      <main className="page">
        <div className="welcome-panel">
          <span className="welcome-emoji">👋</span>

          <h1>Welcome!</h1>

          <p>Choose a section from the menu to get started.</p>

          <div className="quick-links">
            <Link to="/todo">📝 Todo List</Link>
            <Link to="/movies">🎬 Movies</Link>
          </div>
        </div>
      </main>
    </>
  );
}