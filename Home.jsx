
import { Link } from "react-router-dom";
function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <div className="home">
        <div className="home-content">
          <h1>Welcome to Bloom</h1>
          <h2>Discover Your Style</h2>
          <p>Explore the latest women's fashion collections.
            Find beautiful outfits for every occasion.</p>
          <Link to="/products" className="shop-btn">
            Shop Now</Link>
        </div>
      </div>

      {/* INTRODUCTION */}
      <section className="home-section">
        <h1>Welcome to Our Fashion World</h1>
        <p>At Bloom, we believe fashion is a way to express
          your personality. Our collection brings together
          beauty, comfort and modern style.</p>
        <p>Whether you are looking for everyday outfits,
          traditional wear or elegant party dresses,
          Bloom has something special for you.</p>
      </section>

      {/* CATEGORIES */}
      <section className="home-section">
        <h1>Explore Our Collections</h1>
        <div className="category-container">
          <div className="category-card">
            <h2>Western Wear</h2>
            <p>Discover trendy tops, dresses and modern
              outfits for your everyday style.</p>
            <Link to="/products" className="shop-btn">Explore</Link>
          </div>

          <div className="category-card">
            <h2>Traditional Wear</h2>
            <p>Find beautiful ethnic outfits that combine
              tradition and elegance.</p>
            <Link to="/products" className="shop-btn">Explore</Link>
          </div>

          <div className="category-card">
            <h2>Party Wear</h2>
            <p>Make every special occasion memorable
              with stylish party collections.</p>
            <Link to="/products" className="shop-btn">Explore</Link>
          </div>

        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="home-section">
        <h1>Why Choose Bloom?</h1>
        <div className="features-container">
          <div className="feature-card">
            <h3>Quality Products</h3>
            <p>Fashionable collections with quality and comfort.</p>
          </div>

          <div className="feature-card">
            <h3>Affordable Prices</h3>
            <p>Enjoy stylish outfits at budget-friendly prices.</p>
          </div>

          <div className="feature-card">
            <h3>Latest Trends</h3>
            <p>Explore collections inspired by modern fashion.</p>
          </div>

          <div className="feature-card">
            <h3>Happy Shopping</h3>
            <p>Enjoy a simple and comfortable shopping experience.</p>
          </div>
        </div>
      </section>

      {/* FINAL SECTION */}
      <section className="home-section">
        <h1>Upgrade Your Wardrobe Today!</h1>
        <p>Your style, your choice, your confidence.
          Explore Glamour's collection and find your
          favourite fashion today.</p>

        <Link to="/products" className="shop-btn">Start Shopping</Link>
      </section>
    </>
  );
}

export default Home;
