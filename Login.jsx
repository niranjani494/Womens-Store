
import { Link } from "react-router-dom";

function Login() {
  function handleLogin(e) {
    e.preventDefault();
    alert("Login form submitted!");
    e.target.reset();
  }

  return (
    <div className="login">

      {/* Login Introduction */}
      <div className="login-hero">
        <p>WELCOME BACK TO BLOOM</p>
        <h1>Login to Your Account</h1>
        <p>Sign in and continue exploring your favourite
          women's fashion collections.
        </p>
      </div>

      {/* Login Form */}
      <div className="login-container">
        <div className="login-content">
          <h2>Welcome Back!</h2>

          <p>We are happy to see you again.
            Enter your details to continue shopping with Bloom.
          </p>

          <form onSubmit={handleLogin}>
            <label>Email Address</label>
            <input type="email"
              placeholder="Enter your email"
              required
            />
            <label>Password</label>
            <input type="password"
              placeholder="Enter your password"
              required
            />
            <button type="submit">Login</button>
          </form>

          <p className="login-note">Don't have an account? Registration is coming soon!</p>
        </div>
      </div>

      {/* Shopping Benefits */}
      <div className="login-benefits">
        <h2>Why Shop With Bloom?</h2>
        <div className="benefit-container">
          <div>
            <h3>Latest Fashion</h3>
            <p>Discover trendy outfits for every occasion.</p>
          </div>

          <div>
            <h3>Easy Shopping</h3>
            <p>Explore your favourite collections easily.</p>
          </div>

          <div>
            <h3>Affordable Style</h3>
            <p>Find beautiful fashion at affordable prices.</p>
          </div>

        </div>
      </div>

      {/* Back to Shopping */}
      <div className="login-footer">
        <p>Ready to explore our collection?</p>
        <Link to="/products">Continue Shopping</Link>
      </div>

    </div>
  );
}

export default Login;

