
import { useState } from "react";
import "./Hero.css";

function Hero({ onSearch }) {
  const [query, setQuery] = useState("");

  function handleSearch(event) {
    event.preventDefault();
    onSearch(query);

    document.getElementById("explore")?.scrollIntoView({
      behavior: "smooth",
    });
  }

  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <span className="hero-label">
          OPPORTUNITIES FOR STUDENTS
        </span>

        <h1>
          Your next opportunity
          <br />
          starts on <span>campus.</span>
        </h1>

        <p className="hero-description">
          Discover flexible gigs, earn money, and turn your
          skills into opportunities. Find work that fits
          your schedule and your ambitions.
        </p>

        <form className="hero-search" onSubmit={handleSearch}>
          <div className="search-input-wrapper">
            <span className="search-icon" aria-hidden="true">
              ⌕
            </span>

            <input
              type="search"
              placeholder="Try graphic design, tutoring, web development..."
              aria-label="Search gigs"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>

          <button type="submit">Explore gigs</button>
        </form>

        <div className="hero-trust">
          <span aria-hidden="true">✓</span>
          Flexible work. Real skills. New opportunities.
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-image-backdrop"></div>

        <img
          className="hero-image"
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=85"
          alt="Students collaborating around a laptop"
        />

        <div className="hero-floating-card">
          <span className="hero-card-icon">✦</span>
          <div>
            <p className="hero-card-label">EXAMPLE OPPORTUNITY</p>
            <h3>Graphic Design</h3>
            <p className="hero-card-detail">
              Turn your creativity into experience.
            </p>
          </div>
        </div>

        <div className="hero-decoration hero-decoration-one"></div>
        <div className="hero-decoration hero-decoration-two"></div>
      </div>
    </section>
  );
}

export default Hero;
