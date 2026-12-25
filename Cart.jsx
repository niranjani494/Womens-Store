
import { Link } from "react-router-dom";

function Cart({ cart, updateQuantity, removeFromCart }) {

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0);

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity, 0);

  return (
    <div className="cart">

      {/* Cart Introduction */}
      <div className="cart-hero">
        <p>YOUR FASHION JOURNEY CONTINUES</p>
        <h1>Shopping Cart</h1>
        <p>Review your favourite outfits and get ready
          to complete your shopping with Bloom.</p>
      </div>

      {cart.length === 0 ? (
        /* Empty Cart */
        <div className="empty-cart">
          <h2>Your Cart is Empty!</h2>
          <p>You haven't added any products to your cart yet.
            Explore our beautiful fashion collections
            and find something you love.</p>

          <Link to="/products" className="shop-btn">Continue Shopping</Link>
        </div>) : (

        <>
          {/* Cart Items */}
          <div className="cart-list">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div className="cart-item-details">
                  <h3>{item.name}</h3>
                  <p>Price: ₹{item.price}</p>

                  <div className="quantity-control">
                    <button onClick={() => updateQuantity(item.id, -1)}>
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)}>
                      +
                    </button>
                  </div>

                  <p>Subtotal: ₹{item.price * item.quantity}</p>

                  <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="cart-summary">
            <h2>Order Summary</h2>
            <p>Total Products: {totalItems}</p>
            <p>Subtotal: ₹{total}</p>
            <p>Delivery Charges: Free</p>
            <h2>Total Amount: ₹{total}</h2>

            <button onClick={() =>
              alert("Order placed successfully!")}> Place Order
            </button>

            <Link to="/products">Continue Shopping</Link>
          </div>
        </>
      )}

      {/* Shopping Information */}
      <div className="cart-information">
        <h2>Thank You for Shopping with Bloom!</h2>

        <p>We believe every outfit should make you feel
          beautiful and confident. Thank you for choosing
          Bloom for your fashion needs.
        </p>
      </div>
    </div>
  );
}

export default Cart;
