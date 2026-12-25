
function About() {
  return (
    <div className="about">

      {/* Hero Section */}
      <div className="about-hero">
        <p className="about-tagline">WELCOME TO BLOOM</p>
        <h1>Style That Defines You</h1>
        <p>
          Fashion is not just about clothes.
          It's about expressing who you are.
        </p>
      </div>

      {/* Who We Are */}
      <div className="about-content">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800"
            alt="Women's fashion collection"
          />
        </div>

        <div className="about-text">
          <h2>Who We Are</h2>
          <p>
            Welcome to Bloom Women's Clothing Store!
            We bring you beautiful and trendy collections
            designed for every woman.
          </p>

          <p>
            From elegant dresses to stylish tops and
            traditional kurtis, we help you look confident
            and feel comfortable every day.
          </p>

          <p>
            We believe every woman deserves clothing that
            matches her personality, lifestyle and unique
            sense of fashion.
          </p>
        </div>
      </div>

      {/* Our Story */}
      <div className="about-story">
        <h2>Our Story</h2>
        <p>
          Bloom was created with a simple idea:
          to make fashionable clothing easy to discover.
          We bring together modern trends, timeless styles
          and comfortable outfits in one place.
        </p>
        <p>
          Our goal is to make every shopping experience
          enjoyable and help women find outfits they love.
        </p>
      </div>

      {/* Mission */}
      <div className="about-mission">
        <h2>Our Mission</h2>
        <p>
          Our mission is to make fashion accessible to every
          woman by offering quality clothing, affordable
          prices and a wonderful shopping experience.
        </p>
      </div>

      {/* Vision */}
      <div className="about-vision">
        <h2>Our Vision</h2>
        <p>
          Our vision is to become a trusted fashion
          destination where every woman can discover
          her style, express her personality and feel confident.
        </p>
      </div>

      {/* Our Values */}
      <div className="about-values">
        <div>
          <h3>Quality</h3>
          <p>Comfortable and beautiful clothing.</p>
        </div>

        <div>
          <h3>Style</h3>
          <p>Trendy collections for every occasion.</p>
        </div>

        <div>
          <h3>Confidence</h3>
          <p>Helping every woman express herself.</p>
        </div>

        <div>
          <h3>Affordability</h3>
          <p>Fashion that suits your budget.</p>
        </div>
      </div>

      {/* Customer Promise */}
      <div className="about-promise">
        <h2>Our Promise to You</h2>
        <p>
          At Bloom, your satisfaction matters to us.
          We aim to provide a friendly shopping experience,
          beautiful collections and styles that make you
          feel special every day.
        </p>
      </div>

    </div>
  );
}

export default About;
