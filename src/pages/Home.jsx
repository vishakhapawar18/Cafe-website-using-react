import cafe from "../assets/images/cafe.jpg";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      {/* Hero Section */}
      <section
        style={{
          background: "linear-gradient(135deg, #443b3b 0%, #2d2d2d 100%)",
          minHeight: "90vh",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-md-6 text-white">
              <p className="text-warning fw-semibold mb-2" style={{ fontSize: "0.9rem", letterSpacing: "2px" }}>
                 KOTHRUD, PUNE
              </p>
              <h1 style={{ fontSize: "3rem", fontWeight: "800", lineHeight: "1.2" }}>
                Welcome To <br />
                <span className="text-warning">House Of Cafe</span>
              </h1>
              <p className="mt-3 text-secondary" style={{ fontSize: "1rem" }}>
                Fresh brews, warm vibes, and food that feels like home.
              </p>
              <div className="mt-4 d-flex gap-3">
                <Link to="/menu" className="btn btn-warning fw-semibold px-4 py-2">
                  <i className="fas fa-utensils me-2"></i>View Menu
                </Link>
                <Link to="/booking" className="btn btn-outline-light px-4 py-2">
                  <i className="fas fa-calendar-check me-2"></i>Book Table
                </Link>
              </div>
            </div>

            <div className="col-md-6">
              <img
                src={cafe}
                alt="Cafe"
                className="img-fluid"
                style={{
                  borderRadius: "20px",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
                  border: "3px solid rgba(255,193,7,0.3)",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-5" style={{ background: "#f9f5f0" }}>
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-md-6">
              <p className="text-warning fw-semibold mb-1" style={{ letterSpacing: "2px", fontSize: "0.85rem" }}>
                WHO WE ARE
              </p>
              <h2 className="fw-bold mb-3" style={{ fontSize: "2rem" }}>
                About House Of Cafe
              </h2>
              <p className="text-muted" style={{ lineHeight: "1.8" }}>
                House Of Cafe is a cozy and modern cafe located in Kothrud, Pune.
                We serve freshly brewed coffee, tea, sandwiches, pizzas, snacks and
                desserts. Our goal is to provide a relaxing place where friends and
                families can enjoy quality food and beverages.
              </p>
              <Link to="/menu" className="btn btn-dark mt-3 px-4">
                Explore Menu <i className="fas fa-arrow-right ms-2"></i>
              </Link>
            </div>

            <div className="col-md-6">
              <div className="row g-3">
                {[
        
                  { icon: "fas fa-star", label: "Avg Rating", value: "4.8 ⭐" },
                  { icon: "fas fa-utensils", label: "Menu Items", value: "20+" },
                ].map(({ icon, label, value }) => (
                  <div className="col-6" key={label}>
                    <div
                      className="p-3 text-center rounded-3"
                      style={{ background: "#fff", boxShadow: "0 4px 15px rgba(0,0,0,0.07)" }}
                    >
                      <i className={`${icon} text-warning mb-2`} style={{ fontSize: "1.5rem" }}></i>
                      <h5 className="fw-bold mb-0">{value}</h5>
                      <p className="text-muted mb-0" style={{ fontSize: "0.8rem" }}>{label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-5" style={{ background: "#fff" }}>
        <div className="container">
          <p className="text-center text-warning fw-semibold mb-1" style={{ letterSpacing: "2px", fontSize: "0.85rem" }}>
            OUR PROMISE
          </p>
          <h2 className="text-center fw-bold mb-5" style={{ fontSize: "2rem" }}>
            Why Choose Us
          </h2>

          <div className="row g-4 text-center">
            {[
              { icon: "fas fa-mug-hot", title: "Fresh Coffee", desc: "Freshly brewed every morning with premium beans." },
              { icon: "fas fa-utensils", title: "Delicious Food", desc: "Handcrafted recipes made with love daily." },
              { icon: "fas fa-wifi", title: "Free WiFi", desc: "High-speed internet for work or leisure." },
              { icon: "fas fa-users", title: "Family Friendly", desc: "A warm space for everyone to enjoy." },
            ].map(({ icon, title, desc }) => (
              <div className="col-md-3 col-6" key={title}>
                <div
                  className="p-4 rounded-3 h-100"
                  style={{
                    background: "#f9f5f0",
                    transition: "transform 0.2s",
                    cursor: "default",
                  }}
                  onMouseEnter={e => e.currentTarget.style.transform = "translateY(-5px)"}
                  onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
                >
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
                    style={{ width: "55px", height: "55px", background: "#fff3cd" }}
                  >
                    <i className={`${icon} text-warning`} style={{ fontSize: "1.2rem" }}></i>
                  </div>
                  <h6 className="fw-bold mb-1">{title}</h6>
                  <p className="text-muted mb-0" style={{ fontSize: "0.82rem" }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="py-5 text-white text-center"
        style={{ background: "linear-gradient(135deg, #1a1a1a, #2d2d2d)" }}
      >
        <div className="container">
          <h2 className="fw-bold mb-2">Ready for a great experience?</h2>
          <p className="text-secondary mb-4">Book your table today and enjoy the best cafe in Kothrud.</p>
          <Link to="/booking" className="btn btn-warning fw-semibold px-5 py-2">
            <i className="fas fa-calendar-check me-2"></i>Reserve a Table
          </Link>
        </div>
      </section>
    </>
  );
}

export default Home;