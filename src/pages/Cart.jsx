import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../contexts/CartContext";
import "../styles/Cart.css";

function Cart() {
  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useContext(CartContext);

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="container">
      <h1>🛒 Shopping Cart</h1>

      {cart.length === 0 ? (
        <h2>Your cart is empty.</h2>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <img
                src={item.image}
                alt={item.title}
                width="80"
                height="80"
              />

              <div className="cart-info">
                <h3>{item.title}</h3>

                <p>Price: ${item.price.toFixed(2)}</p>

                <div className="quantity-controls">
                  <button onClick={() => decreaseQuantity(item.id)}>
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button onClick={() => increaseQuantity(item.id)}>
                    +
                  </button>
                </div>
              </div>

              <button
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          ))}

          <hr />

          
          <h2>Total: ${totalPrice.toFixed(2)}</h2>

<Link to="/checkout">
  <button
    style={{
      marginTop: "20px",
      padding: "12px 25px",
      cursor: "pointer",
    }}
  >
    Proceed to Checkout
  </button>
</Link>
        </>
      )}
    </div>
  );
}

export default Cart;