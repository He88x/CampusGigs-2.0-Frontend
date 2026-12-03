import { useState } from "react";
import { Link } from "react-router-dom";
import "./Auth.css";

function Login() {
    const [showPassword, setShowPassword] = useState(false);
    function handleSubmit(event) {
  event.preventDefault();

  alert("Login form submitted! Backend authentication will be connected next.");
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
            Real Gigs.
            <br />
            Real Skills.
            <br />
            <span>Brighter Futures.</span>
          </h1>
          <p className="auth-brand-description">
            Find flexible gigs, gain experience, and build the skills
            you need for what's next.
          </p>

          <ul className="auth-benefits">
            <li>Flexible work opportunities</li>
            <li>Build your skills</li>
            <li>Earn while you learn</li>
          </ul>
        </div>

        <p className="auth-panel-footer">
          Built for students. Designed for opportunity.
        </p>
      </section>

      <section className="auth-form-panel">
        <div className="auth-top-link">
          <span>Don't have an account?</span>
          <Link to="/signup">Sign up</Link>
        </div>

        <div className="auth-form-content">
          <h2>Welcome back</h2>
          <p className="auth-subtitle">
            Log in to your CampusGigs account.
          </p>

          <form
            className="auth-form"
            onSubmit={handleSubmit}
            >
            <label htmlFor="login-email">Email address</label>
            <input
              id="login-email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
            />


            <label htmlFor="login-password">Password</label>
            <div className="auth-password-field">
                <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                />

            <button
                type="button"
                className="auth-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
            >
                {showPassword ? "Hide" : "Show"}
            </button>
            </div>



            <div className="auth-form-options">
              <label className="auth-checkbox">
                <input type="checkbox" />
                Remember me
              </label>
              <a href="mailto:support@campusgigs.example?subject=Password%20reset">
                Forgot password?
              </a>
            </div>

            <button type="submit" className="auth-submit">
              Log in <span aria-hidden="true">→</span>
            </button>
          </form>

          <p className="auth-bottom-link">
            New to CampusGigs? <Link to="/signup">Create an account</Link>
          </p>
        </div>
      </section>
    </main>
  );
}

export default Login;
