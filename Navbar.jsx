import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="topbar">
      <Link className="brand" to="/welcome">
        My Application
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>

      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        <Link
          className={location.pathname === "/welcome" ? "active" : ""}
          to="/welcome"
        >
          Welcome
        </Link>

        <Link to="/todo">Todo List</Link>

        <Link to="/movies">Movies</Link>

        <Link to="/">Logout</Link>
      </nav>
    </header>
  );
}