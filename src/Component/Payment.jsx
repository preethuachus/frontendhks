import React, { useState } from "react";

function Payment() {

  const [bookingId, setBookingId] = useState("");
  const [method, setMethod] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePayment = async (e) => {
    e.preventDefault();

    if (loading) return;
    setLoading(true);

    try {

      if (!bookingId || !method || !amount) {
        alert("Please fill all fields");
        setLoading(false);
        return;
      }

      // PayPal payment
      if (method === "card") {

        const response = await fetch(
          "http://127.0.0.1:8000/api/payment/create_payment/",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              amount: amount,
              currency: "USD",
            }),
          }
        );

        const data = await response.json();

        console.log("Backend response:", data);

        if (data && data.approval_url) {
          window.location.href = data.approval_url;
        } else {
          alert("Approval URL not received from backend");
        }

      }

      // Cash payment
      else if (method === "cash") {

        const res = await fetch("http://127.0.0.1:8000/api/payment/", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            booking: bookingId,
            payment_method: "cash",
            Amount: parseInt(amount),
          }),
        });

        if (!res.ok) {
          const errorText = await res.text();
          throw new Error(errorText);
        }

        alert("Cash payment recorded successfully!");

      }

    } catch (err) {
      console.error("Payment error:", err);
      alert("Payment failed. Check console.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center px-4">

      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">

        <h2 className="text-2xl font-bold text-center mb-6">
          Payment
        </h2>

        <form onSubmit={handlePayment} className="space-y-4">

          <div>
            <label className="block text-sm mb-1">
              Booking ID
            </label>

            <input
              type="text"
              value={bookingId}
              onChange={(e) => setBookingId(e.target.value)}
              placeholder="Enter Booking ID"
              className="w-full border rounded-md px-3 py-2 bg-gray-100"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">
              Payment Method
            </label>

            <select
              value={method}
              onChange={(e) => setMethod(e.target.value)}
              className="w-full border rounded-md px-3 py-2"
            >
              <option value="">Select Method</option>
              <option value="card">Card / UPI (PayPal)</option>
              <option value="cash">Cash on Service</option>
            </select>
          </div>

          <div>
            <label className="block text-sm mb-1">
              Amount
            </label>

            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="₹ Enter Amount"
              className="w-full border rounded-md px-3 py-2"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-700 text-white py-2 rounded-lg hover:bg-green-800 transition"
          >
            {loading ? "Processing..." : "Proceed to Payment"}
          </button>

        </form>

      </div>

    </div>
  );
}

export default Payment;