
function Payment() {
  return (
    <div className="container py-5">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "600px" }}>
        <h2 className="text-center mb-4">
          <i className="fas fa-credit-card me-2"></i>
          Payment
        </h2>

        <form>
          <div className="mb-3">
            <label className="form-label">Card Holder Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter Name"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Card Number</label>
            <input
              type="text"
              className="form-control"
              placeholder="1234 5678 9012 3456"
            />
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Expiry Date</label>
              <input
                type="text"
                className="form-control"
                placeholder="MM/YY"
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">CVV</label>
              <input
                type="password"
                className="form-control"
                placeholder="123"
              />
            </div>
          </div>

          <button type="button" className="btn btn-success w-100 mt-4">
            Pay Now
          </button>
        </form>
      </div>
    </div>
  );
}

export default Payment;