import { useState } from "react";

function Booking() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    date: "",
    time: "",
    guests: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleBooking = () => {
    const { name, mobile, date, time, guests } = formData;

    if (!name || !mobile || !date || !time || !guests) {
      alert("Please fill in all fields!");
      return;
    }

    alert(`Table booked for ${name} on ${date} at ${time} for ${guests} guest(s)!`);
  };

  return (
    <div className="container py-5">
      <h1 className="text-center mb-4">
        <i className="fas fa-calendar-check me-2"></i>
        Table Booking
      </h1>

      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "600px" }}>
        <input
          type="text"
          name="name"
          className="form-control mb-3"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="tel"
          name="mobile"
          className="form-control mb-3"
          placeholder="Mobile Number"
          value={formData.mobile}
          onChange={handleChange}
        />

        <input
          type="date"
          name="date"
          className="form-control mb-3"
          value={formData.date}
          onChange={handleChange}
        />

        <input
          type="time"
          name="time"
          className="form-control mb-3"
          value={formData.time}
          onChange={handleChange}
        />

        <input
          type="number"
          name="guests"
          className="form-control mb-3"
          placeholder="Number of Guests"
          value={formData.guests}
          onChange={handleChange}
        />

        <button
          type="button"
          className="btn btn-dark w-100"
          onClick={handleBooking}
        >
          Book Table
        </button>
      </div>
    </div>
  );
}

export default Booking;