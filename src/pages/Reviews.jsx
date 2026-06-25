import { useState } from "react";

// ---- Initial Reviews Data ----
const initialReviews = [
  {
    id: 1,
    name: "Rahul Patil",
    rating: 5,
    review: "Best cafe in Kothrud. Amazing coffee and atmosphere!",
    avatar: "RP",
    date: "June 2025",
  },
  {
    id: 2,
    name: "Priya Sharma",
    rating: 5,
    review: "Delicious snacks and very friendly staff. Love this place!",
    avatar: "PS",
    date: "May 2025",
  },
  {
    id: 3,
    name: "Amit Joshi",
    rating: 4,
    review: "Nice ambience and comfortable seating. Will visit again.",
    avatar: "AJ",
    date: "May 2025",
  },
  {
    id: 4,
    name: "Sneha Kulkarni",
    rating: 5,
    review: "The cold coffee here is absolutely amazing. Best in Pune!",
    avatar: "SK",
    date: "April 2025",
  },
];

// ---- CSS Animation ----
const styles = `
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(30px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .review-card {
    animation: fadeInUp 0.4s ease forwards;
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .review-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 30px rgba(0,0,0,0.12) !important;
  }
  .star-btn {
    background: none;
    border: none;
    font-size: 1.8rem;
    cursor: pointer;
    transition: transform 0.15s;
  }
  .star-btn:hover { transform: scale(1.2); }
  .avatar {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: linear-gradient(135deg, #f59e0b, #d97706);
    color: white;
    font-weight: 700;
    font-size: 0.85rem;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
`;

// ---- Star Display Component ----
function StarDisplay({ rating }) {
  return (
    <span>
      {[1, 2, 3, 4, 5].map((s) => (
        <span
          key={s}
          style={{ color: s <= rating ? "#f59e0b" : "#ddd", fontSize: "1rem" }}
        >
          ★
        </span>
      ))}
    </span>
  );
}

// ---- Main Reviews Page ----
function Reviews() {

  const [reviews, setReviews] = useState(initialReviews);

  // Form state
  const [name, setName] = useState("");
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [hovered, setHovered] = useState(0);

  // Messages
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Average rating calculate करा
  const avgRating = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1);

  // Submit handler
  const handleSubmit = () => {

    // Validation
    if (!name.trim() || !reviewText.trim() || rating === 0) {
      setError("Please fill all fields and select a rating.");
      return;
    }

    // Extract the initials from the name — for the avatar.
    const initials = name.trim().split(" ").map((w) => w[0].toUpperCase()).join("").slice(0, 2);

    // new review object
    const newReview = {
      id: Date.now(),
      name: name.trim(),
      rating: rating,
      review: reviewText.trim(),
      avatar: initials,
      date: new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" }),
    };

    // Reviews list  add  — top 
    setReviews([newReview, ...reviews]);

    // Form reset करा
    setName("");
    setRating(0);
    setReviewText("");
    setHovered(0);
    setError("");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <>
      <style>{styles}</style>

      <div className="container py-5">

        {/* ---- Page Header ---- */}
        <div className="text-center mb-5">
          <p className="text-warning fw-semibold mb-1" style={{ letterSpacing: "2px", fontSize: "0.85rem" }}>
            WHAT PEOPLE SAY
          </p>
          <h2 className="fw-bold mb-3">Customer Reviews</h2>

          {/* Average Rating Badge */}
          <div
            className="d-inline-flex align-items-center gap-2 px-4 py-2 rounded-pill"
            style={{ background: "#fff3cd" }}
          >
            <span className="fw-bold fs-4 text-warning">{avgRating}</span>
            <StarDisplay rating={Math.round(avgRating)} />
            <span className="text-muted" style={{ fontSize: "0.85rem" }}>
              ({reviews.length} reviews)
            </span>
          </div>
        </div>

        {/* ---- Review Cards ---- */}
        <div className="row g-4 mb-5">
          {reviews.map((r, i) => (
            <div
              className="col-md-4 col-sm-6"
              key={r.id}
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div
                className="card border-0 rounded-4 h-100 review-card"
                style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.07)", background: "#fafafa" }}
              >
                <div className="card-body p-4">

                  {/* Name + Avatar */}
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <div className="avatar">{r.avatar}</div>
                    <div>
                      <h6 className="fw-bold mb-0">{r.name}</h6>
                      <small className="text-muted">{r.date}</small>
                    </div>
                  </div>

                  {/* Stars */}
                  <StarDisplay rating={r.rating} />

                  {/* Review Text */}
                  <p className="text-muted mt-2 mb-0" style={{ fontSize: "0.9rem", lineHeight: "1.6" }}>
                    "{r.review}"
                  </p>

                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ---- Write a Review Form ---- */}
        <div
          className="mx-auto rounded-4 p-4 p-md-5"
          style={{ maxWidth: "600px", background: "#1a1a1a", boxShadow: "0 8px 40px rgba(0,0,0,0.15)" }}
        >
          <h5 className="fw-bold text-white mb-1">
            <i className="fas fa-pen me-2 text-warning"></i>Write a Review
          </h5>
          <p className="text-secondary mb-4" style={{ fontSize: "0.85rem" }}>
            Share your experience with us
          </p>

          {/* Name Input */}
          <input
            type="text"
            className="form-control mb-3 border-0"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ background: "#2d2d2d", color: "#fff", borderRadius: "10px" }}
          />

          {/* Star Rating Picker */}
          <div className="mb-3">
            <p className="text-secondary mb-1" style={{ fontSize: "0.8rem" }}>Your Rating</p>
            <div className="d-flex gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <button
                  key={s}
                  className="star-btn"
                  style={{ color: s <= (hovered || rating) ? "#f59e0b" : "#555" }}
                  onMouseEnter={() => setHovered(s)}
                  onMouseLeave={() => setHovered(0)}
                  onClick={() => setRating(s)}
                >
                  ★
                </button>
              ))}
            </div>
          </div>

          {/* Review Textarea */}
          <textarea
            className="form-control mb-3 border-0"
            rows={3}
            placeholder="Tell us about your experience..."
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            style={{ background: "#2d2d2d", color: "#fff", borderRadius: "10px", resize: "none" }}
          />

          {/* Error Message */}
          {error && (
            <p className="text-danger mb-2" style={{ fontSize: "0.85rem" }}>
              <i className="fas fa-exclamation-circle me-1"></i>{error}
            </p>
          )}

          {/* Success Message */}
          {submitted && (
            <p className="text-success mb-2" style={{ fontSize: "0.85rem" }}>
              <i className="fas fa-check-circle me-1"></i>Review submitted! Thank you 🎉
            </p>
          )}

          {/* Submit Button */}
          <button
            className="btn btn-warning w-100 fw-semibold py-2"
            onClick={handleSubmit}
          >
            <i className="fas fa-paper-plane me-2"></i>Submit Review
          </button>

        </div>
      </div>
    </>
  );
}

export default Reviews;