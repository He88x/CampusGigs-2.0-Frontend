
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            Campus<span>Gigs</span>
          </a>

          <p>
            Helping students discover opportunities,
            earn money, and build real-world skills.
          </p>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>
          <a href="#explore">Browse gigs</a>
          <a href="#how-it-works">How it works</a>
        </div>

        <div className="footer-links">
          <h3>Get started</h3>
          <a href="/login">Log in</a>
          <a href="/signup">Create an account</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} CampusGigs.
          Built for student opportunities.
        </p>

        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}

export default Footer;
