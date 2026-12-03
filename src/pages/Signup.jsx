
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Auth.css";

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (password !== confirmPassword) {
      setPasswordError("Passwords do not match. Please try again.");
      return;
    }

    setPasswordError("");
    alert(
      "Passwords match! Account registration will be connected next."
    );
  }

  return (
    <main className="auth-page">
      <section className="auth-brand-panel">
        <Link to="/" className="auth-logo">
          Campus<span>Gigs</span>
        </Link>

        <div className="auth-brand-content">
          <p className="auth-eyebrow">YOUR NEXT OPPORTUNITY</p>

          <h1>
            Your Skills.
            <br />
            Your Future.
            <br />
            <span>Your Opportunity.</span>
          </h1>

          <p className="auth-brand-description">
            Join a community of students discovering flexible work,
            gaining experience, and turning their skills into opportunities.
          </p>

          <ul className="auth-benefits">
            <li>Discover student-friendly gigs</li>
            <li>Showcase your skills</li>
            <li>Build real-world experience</li>
          </ul>
        </div>

        <p className="auth-panel-footer">
          Built for students. Designed for opportunity.
        </p>
      </section>

      <section className="auth-form-panel">
        <div className="auth-top-link">
          <span>Already have an account?</span>
          <Link to="/login">Log in</Link>
        </div>

        <div className="auth-form-content">
          <h2>Create your account</h2>

          <p className="auth-subtitle">
            Get started with CampusGigs today.
          </p>

          <form className="auth-form" onSubmit={handleSubmit}>
            <label htmlFor="signup-name">Full name</label>
            <input
              id="signup-name"
              name="fullName"
              type="text"
              placeholder="Enter your full name"
              autoComplete="name"
              required
            />

            <label htmlFor="signup-email">Email address</label>
            <input
              id="signup-email"
              name="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
            />

            {/* Password field */}
            <label htmlFor="signup-password">Password</label>

            <div className="auth-password-field">
              <input
                id="signup-password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                autoComplete="new-password"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setPasswordError("");
                }}
                minLength={8}
                required
              />

              <button
                type="button"
                className="auth-password-toggle"
                onClick={() => setShowPassword((previous) => !previous)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {/* Confirm password field */}
            <label htmlFor="signup-confirm-password">
              Confirm password
            </label>

            <div className="auth-password-field">
              <input
                id="signup-confirm-password"
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Enter your password again"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(event) => {
                  setConfirmPassword(event.target.value);
                  setPasswordError("");
                }}
                minLength={8}
                required
              />

              <button
                type="button"
                className="auth-password-toggle"
                onClick={() =>
                  setShowConfirmPassword((previous) => !previous)
                }
              >
                {showConfirmPassword ? "Hide" : "Show"}
              </button>
            </div>

            {passwordError && (
              <p className="auth-error" role="alert">
                {passwordError}
              </p>
            )}

            <label htmlFor="signup-skills">
              Your skills{" "}
              <span className="auth-optional">(optional)</span>
            </label>

            <input
              id="signup-skills"
              name="skills"
              type="text"
              placeholder="e.g. Design, writing, coding"
            />

            <label className="auth-checkbox auth-terms">
              <input type="checkbox" name="agreeToTerms" required />
              <span>
                I agree to the <a href="#terms">Terms of Service</a> and
                <a href="#privacy"> Privacy Policy</a>.
              </span>
            </label>

            <button type="submit" className="auth-submit">
              Create account <span aria-hidden="true">→</span>
            </button>
          </form>

          <p className="auth-bottom-link">
            Already a member? <Link to="/login">Log in</Link>
          </p>
        </div>
      </section>
    </main>
  );
}

export default Signup;
