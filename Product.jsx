import { Link } from "react-router-dom";
const products = [
  {
    id: 1,
    name: "Floral Summer Dress",
    category: "Western Wear",
    price: 899,
    description: "Beautiful floral dress perfect for summer outings.",
    image: "Floral Summer Dress Model.png"  },
  {
    id: 2,
    name: "Casual Top",
    category: "Casual Wear",
    price: 599,
    description: "Comfortable and stylish top for everyday wear.",
    image: "Floral Blouse Fashion Portrait.png"
  },
  {
    id: 3,
    name: "Traditional Kurti",
    category: "Traditional Wear",
    price: 799,
    description: "Elegant traditional style for a beautiful look.",
    image: "Maroon Kurti Fashion Portrait.png"
  },
  {
    id: 4,
    name: "Party Wear Dress",
    category: "Party Wear",
    price: 1299,
    description: "A stylish outfit for parties and special occasions.",
    image: "Maroon Embroidered Tulle Gown Model.png"
  }
];

function Product({ addToCart }) {
  return (
    <div className="products">
      {/* Page Introduction */}
      <div className="product-hero">
        <p>EXPLORE OUR FASHION COLLECTION</p>
        <h1>Our Products</h1>
        <p>Discover beautiful outfits designed to make
          every moment special. Find your favourite style
          at Glamour.</p>
      </div>

      {/* Product Categories */}
      <div className="product-categories">
        <h2>Find Your Style</h2>
        <p>From casual everyday outfits to elegant party wear,
          explore our collection of women's fashion.</p>
      </div>

      {/* Product List */}
      <div className="product-container">{products.map((item) => (
        <div className="product-card" key={item.id}>
          <img src={item.image} alt={item.name} />
          <p className="product-category">{item.category}</p>
          <h3>{item.name}</h3>
          <p className="product-description">{item.description}</p>
          <p className="product-price">₹{item.price}</p>
          <button onClick={() => addToCart(item)}>Add to Cart</button>
        </div>
      ))}
      </div>

      {/* Shopping Information */}
      <div className="product-info">
        <h2>Fashion for Every Occasion</h2>
        <p>Whether you are going to college, meeting friends,
          attending a celebration or enjoying a special day,
          Glamour has outfits to match your style.</p>
      </div>

      {/* Final Section */}
      <div className="product-offer">
        <h2>Find Your Perfect Look!</h2>
        <p>Choose your favourite outfit and add it to your cart.
          Your next favourite fashion style is waiting for you.</p>
        <Link to="/cart">View Your Cart</Link>
      </div>
    </div>
  );
}

export default Product;
