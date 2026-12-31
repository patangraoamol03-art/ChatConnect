
import { Link } from 'react-router-dom';
import './Login.css';

function Login() {
  return (
    <div className="auth-page">

      {/* Left branding section */}
      <section className="auth-visual">

        <div className="visual-glow glow-one"></div>
        <div className="visual-glow glow-two"></div>

        <div className="brand">
          <div className="brand-icon">C</div>
          <span>ChatConnect</span>
        </div>

        <div className="visual-content">
          <span className="eyebrow">YOUR SPACE TO CONNECT</span>

          <h1>
            Conversations
            <br />
            that bring us
            <br />
            <span>closer.</span>
          </h1>

          <p>
            A simpler way to stay connected.
            Share thoughts, exchange ideas and
            keep every conversation going.
          </p>

          <div className="chat-preview">

            <div className="preview-header">
              <div className="preview-avatar">R</div>

              <div className="preview-user">
                <strong>Rahul Sharma</strong>
                <span><i></i> Online</span>
              </div>

              <div className="preview-dots">•••</div>
            </div>

            <div className="preview-messages">
              <div className="message received">
                Hey! How's your project going?
              </div>

              <div className="message sent">
                Going great! Just building something exciting.
                <span>10:42 AM ✓✓</span>
              </div>

              <div className="message received">
                That's awesome! 🚀
              </div>
            </div>

            <div className="preview-input">
              <span>Write a message...</span>
              <div>➤</div>
            </div>

          </div>
        </div>

        <div className="visual-footer">
          <span>© 2026 ChatConnect</span>
          <span>Built for meaningful conversations.</span>
        </div>

      </section>

      {/* Right login section */}
      <section className="auth-form-section">

        <div className="form-wrapper">

          <div className="mobile-brand">
            <div className="brand-icon">C</div>
            <span>ChatConnect</span>
          </div>

          <div className="form-heading">
            <span className="form-label">WELCOME BACK</span>
            <h2>Sign in to your account</h2>
            <p>
              Enter your credentials to continue your conversations.
            </p>
          </div>

          <form onSubmit={(e) => e.preventDefault()}>

            <div className="input-group">
              <label htmlFor="email">Email address</label>

              <input
                type="email"
                id="email"
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="input-group">
              <div className="password-label">
                <label htmlFor="password">Password</label>
                <a href="#forgot-password">Forgot password?</a>
              </div>

              <input
                type="password"
                id="password"
                placeholder="Enter your password"
                required
              />
            </div>

            <button type="submit" className="sign-in-button">
              Sign in
              <span>→</span>
            </button>

          </form>

          <div className="form-divider">
            <span>NEW TO CHATCONNECT?</span>
          </div>

          <p className="signup-text">
            Don't have an account?
            <Link to="/register">Create an account</Link>
          </p>

          <div className="security-note">
            <span>✦</span>
            Your conversations deserve a secure space.
          </div>

        </div>

      </section>

    </div>
  );
}

export default Login;
