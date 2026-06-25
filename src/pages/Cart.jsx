import { useLocation, useNavigate, Link } from "react-router-dom";

function Cart() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const cart = state?.cart || [];

  const totalPrice = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  if (cart.length === 0) {
    return (
      <div className="container py-5 text-center">
        <i className="fas fa-shopping-cart fa-4x text-muted mb-4"></i>
        <h3 className="text-muted">Your cart is empty</h3>
        <Link to="/menu" className="btn btn-dark mt-3 px-4">
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-5" style={{ maxWidth: "700px" }}>
      <p className="text-warning fw-semibold mb-1" style={{ letterSpacing: "2px", fontSize: "0.85rem" }}>
        YOUR ORDER
      </p>
      <h2 className="fw-bold mb-4">Order Summary</h2>

      {cart.map((item) => (
        <div
          key={item.id}
          className="d-flex align-items-center gap-3 mb-3 p-3 rounded-3"
          style={{ background: "#f9f5f0" }}
        >
          <img
            src={item.image}
            alt={item.name}
            style={{ width: "65px", height: "65px", objectFit: "cover", borderRadius: "10px" }}
          />
          <div className="flex-grow-1">
            <h6 className="fw-bold mb-0">{item.name}</h6>
            <small className="text-muted">₹{item.price} × {item.qty}</small>
          </div>
          <span className="fw-bold text-warning">₹{item.price * item.qty}</span>
        </div>
      ))}

      <div
        className="d-flex justify-content-between align-items-center p-3 rounded-3 mt-3"
        style={{ background: "#1a1a1a", color: "#fff" }}
      >
        <span className="fw-semibold">Total Amount</span>
        <span className="fw-bold text-warning fs-5">₹{totalPrice}</span>
      </div>

      <button
        className="btn btn-warning w-100 mt-3 py-2 fw-semibold"
        onClick={() => navigate("/payment", { state: { cart, totalPrice } })}
      >
        <i className="fas fa-credit-card me-2"></i>Proceed to Payment
      </button>

      <Link to="/menu" className="btn btn-outline-dark w-100 mt-2">
        <i className="fas fa-arrow-left me-2"></i>Back to Menu
      </Link>
    </div>
  );
}

export default Cart;