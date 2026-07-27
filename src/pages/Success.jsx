import { Link } from "react-router-dom";

function Success() {
  return (
    <div className="container">
      <h1>🎉 Order Successful!</h1>

      <p>
        Thank you for shopping with AI Shop.
      </p>

      <Link to="/products">
        <button>
          Continue Shopping
        </button>
      </Link>
    </div>
  );
}

export default Success;