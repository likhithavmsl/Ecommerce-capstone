import { useContext } from "react";
import { CartContext } from "../contexts/CartContext";
import "../styles/ProductCard.css";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = () => {
    addToCart(product);
    alert(`${product.title} added to cart!`);
  };

  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.title}
      />

      <h3 className="title">
        {product.title}
      </h3>

      <h2 className="price">
        ${product.price.toFixed(2)}
      </h2>

      <p className="category">
        {product.category}
      </p>

      <button onClick={handleAddToCart}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;