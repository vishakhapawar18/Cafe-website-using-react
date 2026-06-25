import { useState } from "react";
import { useNavigate } from "react-router-dom";
import menuData from "../data/menuData";

function Menu() {
  const [cart, setCart] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const navigate = useNavigate();

  // all categories 
  const categories = ["All", ...new Set(menuData.map((item) => item.category))];

  // filter  items
  const filteredItems = activeCategory === "All"
    ? menuData
    : menuData.filter((item) => item.category === activeCategory);

  // Cart  item add 
  const addToCart = (item) => {
    setCart((prev) => {
      const found = prev.find((i) => i.id === item.id);
      if (found) {
        return prev.map((i) => i.id === item.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  // Quantity ajust more less
  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((i) => i.id === id ? { ...i, qty: i.qty + delta } : i)
        .filter((i) => i.qty > 0)
    );
  };

  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <div className="container py-5" style={{ paddingBottom: totalItems > 0 ? "90px" : "3rem" }}>

      {/* ---- Page Header ---- */}
      <p className="text-warning fw-semibold mb-1" style={{ letterSpacing: "2px", fontSize: "0.85rem" }}>
        WHAT WE SERVE
      </p>
      <h2 className="fw-bold mb-4">Our Menu</h2>

      {/* ---- Category Buttons ---- */}
      <div className="d-flex gap-2 flex-wrap mb-4">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`btn btn-sm px-3 py-2 rounded-pill fw-semibold ${
              activeCategory === cat ? "btn-dark" : "btn-outline-dark"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* ---- Items Count ---- */}
      <p className="text-muted mb-3" style={{ fontSize: "0.9rem" }}>
        {filteredItems.length} items found
      </p>

      {/* ---- Menu Cards ---- */}
      <div className="row g-4">
        {filteredItems.map((item) => {

          const cartItem = cart.find((i) => i.id === item.id);

          return (
            <div className="col-lg-3 col-md-4 col-6" key={item.id}>
              <div
                className="card border-0 rounded-4 h-100"
                style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.09)" }}
              >

                {/* Image — full width, fixed height */}
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: "100%",
                    height: "180px",
                    objectFit: "cover",
                    borderRadius: "16px 16px 0 0",
                  }}
                />

                {/* Card Body */}
                <div className="card-body d-flex flex-column p-3">

                  {/* Category Badge */}
                  <span
                    className="badge bg-warning text-dark mb-2"
                    style={{ fontSize: "0.7rem", width: "fit-content" }}
                  >
                    {item.category}
                  </span>

                  {/* Name */}
                  <h6 className="fw-bold mb-1">{item.name}</h6>

                  {/* Description */}
                  <p className="text-muted mb-3" style={{ fontSize: "0.8rem", lineHeight: "1.5" }}>
                    {item.description}
                  </p>

                  {/* Price + Add Button */}
                  <div className="d-flex justify-content-between align-items-center mt-auto">

                    <span className="fw-bold text-warning fs-6">₹{item.price}</span>

                    {/* Add button —  if item not cart  */}
                    {!cartItem && (
                      <button
                        className="btn btn-dark btn-sm px-3"
                        onClick={() => addToCart(item)}
                      >
                        <i className="fas fa-plus me-1"></i> Add
                      </button>
                    )}

                    {/* Quantity buttons — item in cart  */}
                    {cartItem && (
                      <div className="d-flex align-items-center gap-2">
                        <button
                          className="btn btn-outline-dark btn-sm"
                          onClick={() => updateQty(item.id, -1)}
                        >
                          −
                        </button>
                        <span className="fw-bold">{cartItem.qty}</span>
                        <button
                          className="btn btn-dark btn-sm"
                          onClick={() => updateQty(item.id, 1)}
                        >
                          +
                        </button>
                      </div>
                    )}

                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ---- Bottom Bar —  only see if items in cart ---- */}
      {totalItems > 0 && (
        <div
          className="fixed-bottom p-3"
          style={{ background: "#1a1a1a" }}
        >
          <div className="container d-flex justify-content-between align-items-center">

            <div className="text-white">
              <span className="fw-semibold">{totalItems} item{totalItems > 1 ? "s" : ""}</span>
              <span className="text-warning fw-bold ms-3 fs-5">₹{totalPrice}</span>
            </div>

            <button
              className="btn btn-warning fw-semibold px-4"
              onClick={() => navigate("/cart", { state: { cart } })}
            >
              View Order <i className="fas fa-arrow-right ms-1"></i>
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

export default Menu;