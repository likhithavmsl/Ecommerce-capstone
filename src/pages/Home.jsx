import "../styles/Home.css";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="container">
      <section className="hero">
        <h1>🛍 Welcome to AI Shop</h1>

        <p>
          Discover amazing products at the best prices.
        </p>

        <Link to="/products">
          <button className="shop-btn">
            Shop Now
          </button>
        </Link>
      </section>

      <section className="features">
        <div className="feature-card">
          <h2>🚚 Free Delivery</h2>
          <p>Free delivery on orders over $50.</p>
        </div>

        <div className="feature-card">
          <h2>💳 Secure Payments</h2>
          <p>100% secure payment gateway.</p>
        </div>

        <div className="feature-card">
          <h2>⭐ Quality Products</h2>
          <p>Only premium quality products.</p>
        </div>
      </section>
    </div>
  );
}

export default Home;