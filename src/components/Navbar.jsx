import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm sticky-top py-3">
      <div className="container">

        {/* Brand */}
        <Link className="navbar-brand fw-semibold d-flex align-items-center gap-2" to="/">
          <i className="fas fa-mug-hot text-warning" style={{ fontSize: "1.2rem" }}></i>
          <span style={{ fontSize: "1.1rem" }}>
            House <span className="text-warning">Of</span> Cafe
          </span>
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler border-0"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto gap-1">

            <li className="nav-item">
              <Link
                to="/"
                className={`nav-link d-flex align-items-center gap-1 px-3 py-2 rounded ${location.pathname === "/" ? "bg-warning text-dark fw-semibold" : ""}`}
                style={{ fontSize: "0.9rem" }}
              >
                <i className="fas fa-home" style={{ fontSize: "0.85rem" }}></i> Home
              </Link>
            </li>

            <li className="nav-item">
              <Link
                to="/menu"
                className={`nav-link d-flex align-items-center gap-1 px-3 py-2 rounded ${location.pathname === "/menu" ? "bg-warning text-dark fw-semibold" : ""}`}
                style={{ fontSize: "0.9rem" }}
              >
                <i className="fas fa-utensils" style={{ fontSize: "0.85rem" }}></i> Menu
              </Link>
            </li>

            <li className="nav-item">
              <Link
                to="/reviews"
                className={`nav-link d-flex align-items-center gap-1 px-3 py-2 rounded ${location.pathname === "/reviews" ? "bg-warning text-dark fw-semibold" : ""}`}
                style={{ fontSize: "0.9rem" }}
              >
                <i className="fas fa-star" style={{ fontSize: "0.85rem" }}></i> Reviews
              </Link>
            </li>

            <li className="nav-item">
              <Link
                to="/booking"
                className={`nav-link d-flex align-items-center gap-1 px-3 py-2 rounded ${location.pathname === "/booking" ? "bg-warning text-dark fw-semibold" : ""}`}
                style={{ fontSize: "0.9rem" }}
              >
                <i className="fas fa-calendar-check" style={{ fontSize: "0.85rem" }}></i> Booking
              </Link>
            </li>

            <li className="nav-item">
              <Link
                to="/cart"
                className={`nav-link d-flex align-items-center gap-1 px-3 py-2 rounded ${location.pathname === "/cart" ? "bg-warning text-dark fw-semibold" : ""}`}
                style={{ fontSize: "0.9rem" }}
              >
                <i className="fas fa-shopping-cart" style={{ fontSize: "0.85rem" }}></i> Cart
              </Link>
            </li>

            <li className="nav-item">
              <Link
                to="/payment"
                className={`nav-link d-flex align-items-center gap-1 px-3 py-2 rounded ${location.pathname === "/payment" ? "bg-warning text-dark fw-semibold" : ""}`}
                style={{ fontSize: "0.9rem" }}
              >
                <i className="fas fa-credit-card" style={{ fontSize: "0.85rem" }}></i> Payment
              </Link>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;