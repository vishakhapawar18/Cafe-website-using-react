import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer style={{ background: "#1a1a1a", color: "#fff" }}>

      <div className="container py-5">
        <div className="row g-4">

          {/* Brand */}
          <div className="col-md-4">
            <h5 className="fw-bold text-warning mb-2">
              <i className="fas fa-mug-hot me-2"></i>House Of Cafe
            </h5>
            <p className="text-secondary" style={{ fontSize: "0.88rem", lineHeight: "1.7" }}>
              A cozy and modern cafe in Kothrud, Pune. Serving fresh coffee,
              delicious food, and warm vibes every day.
            </p>
            <div className="d-flex gap-3 mt-3">
              <a href="#" className="text-warning fs-5"><i className="fab fa-instagram"></i></a>
              <a href="#" className="text-warning fs-5"><i className="fab fa-facebook"></i></a>
              <a href="#" className="text-warning fs-5"><i className="fab fa-twitter"></i></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-md-2">
            <h6 className="fw-bold text-warning mb-3">Quick Links</h6>
            <ul className="list-unstyled" style={{ fontSize: "0.88rem" }}>
              {[
                { to: "/", label: "Home" },
                { to: "/menu", label: "Menu" },
                { to: "/reviews", label: "Reviews" },
                { to: "/booking", label: "Booking" },
                { to: "/cart", label: "Cart" },
              ].map(({ to, label }) => (
                <li key={to} className="mb-2">
                  <Link
                    to={to}
                    className="text-secondary text-decoration-none"
                    style={{ transition: "color 0.2s" }}
                    onMouseEnter={e => e.target.style.color = "#f59e0b"}
                    onMouseLeave={e => e.target.style.color = "#6c757d"}
                  >
                    <i className="fas fa-chevron-right me-1" style={{ fontSize: "0.7rem" }}></i>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-md-3">
            <h6 className="fw-bold text-warning mb-3">Contact Us</h6>
            <ul className="list-unstyled text-secondary" style={{ fontSize: "0.88rem" }}>
              <li className="mb-2">
                <i className="fas fa-map-marker-alt text-warning me-2"></i>
                Kothrud, Pune, Maharashtra
              </li>
              <li className="mb-2">
                <i className="fas fa-phone text-warning me-2"></i>
                +91 98765 43210
              </li>
              <li className="mb-2">
                <i className="fas fa-envelope text-warning me-2"></i>
                hello@houseofcafe.in
              </li>
              <li className="mb-2">
                <i className="fas fa-clock text-warning me-2"></i>
                Mon–Sun: 8:00 AM – 10:00 PM
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="col-md-3">
            <h6 className="fw-bold text-warning mb-3">Opening Hours</h6>
            <ul className="list-unstyled text-secondary" style={{ fontSize: "0.88rem" }}>
              {[
                { day: "Monday – Friday", time: "8:00 AM – 10:00 PM" },
                { day: "Saturday", time: "9:00 AM – 11:00 PM" },
                { day: "Sunday", time: "10:00 AM – 9:00 PM" },
              ].map(({ day, time }) => (
                <li key={day} className="mb-2 d-flex justify-content-between">
                  <span>{day}</span>
                  <span className="text-warning">{time}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{ borderTop: "1px solid #2d2d2d" }}>
        <div className="container py-3 d-flex flex-column flex-md-row justify-content-between align-items-center">
          <p className="text-secondary mb-0" style={{ fontSize: "0.82rem" }}>
            © 2026 House Of Cafe. All rights reserved.
          </p>
          <p className="text-secondary mb-0" style={{ fontSize: "0.82rem" }}>
            Developed by{" "}
            <span className="text-warning fw-semibold">Vishakha pawar</span>
            {" "}<i className="fas fa-heart text-danger" style={{ fontSize: "0.75rem" }}></i>
          </p>
        </div>
      </div>

    </footer>
  );
}

export default Footer;