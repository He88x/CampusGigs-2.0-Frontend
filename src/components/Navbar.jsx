
import { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="navbar">
      <a href="#home" className="navbar-logo" onClick={closeMenu}>
        Campus<span>Gigs</span>
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <div className={`navbar-menu ${menuOpen ? "open" : ""}`}>
        <nav className="navbar-links">
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#explore" onClick={closeMenu}>Explore Gigs</a>
          <a href="#how-it-works" onClick={closeMenu}>How It Works</a>
        </nav>

        <div className="navbar-actions">
          <a href="/login" className="login-link" onClick={closeMenu}>
            Log in
          </a>
          <a href="/signup" className="signup-button" onClick={closeMenu}>
            Sign up
          </a>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
