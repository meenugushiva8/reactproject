// src/Cart.jsx
import React, { useState } from "react";
import { useCart } from "./CartContext";
import "bootstrap/dist/css/bootstrap.min.css";
import { QRCodeCanvas } from "qrcode.react"; // QR code component

function Cart() {
  const { cart, removeFromCart, increaseQuantity, decreaseQuantity, clearCart } = useCart();
  const [manualDiscount, setManualDiscount] = useState(0);
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [couponCode, setCouponCode] = useState("");
  const [showQR, setShowQR] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.18; // 18% tax
  const grandTotal = subtotal + tax - manualDiscount - couponDiscount;

  const applyCoupon = () => {
    if (couponCode === "SAVE50") {
      setCouponDiscount(50);
    } else {
      setCouponDiscount(0);
      alert("Invalid coupon code!");
    }
  };

  return (
    <div className="container my-4">
      <div className="row">
        {/* LEFT SIDE - Cart Items */}
        <div className="col-md-7">
          <h3 className="mb-4 p-5">🛒 Your Cart ({cart.length} Items)</h3>

          {cart.length === 0 ? (
            <div className="alert alert-info">Your cart is empty.</div>
          ) : (
            cart.map((item) => (
              <div
                className="card mb-3 shadow-sm"
                key={item.id}
                style={{ maxWidth: "480%", margin: "0 auto", fontSize: "14px" }}
              >
                <div className="row g-0 align-items-center">
                  <div className="col-3">
                    <img
                      src={item.img}
                      alt={item.name}
                      className="img-fluid rounded-start"
                      style={{ height: "80px", objectFit: "cover" }}
                    />
                  </div>
                  <div className="col-9">
                    <div className="card-body d-flex justify-content-between align-items-center p-2">
                      <div>
                        <h6 className="card-title mb-1">{item.name}</h6>
                        <p className="text-primary fw-bold mb-1">₹{item.price}</p>
                        <div className="btn-group btn-group-sm" role="group">
                          <button
                            className="btn btn-outline-secondary"
                            onClick={() => decreaseQuantity(item.id)}
                          >
                            -
                          </button>
                          <span className="px-2">{item.quantity}</span>
                          <button
                            className="btn btn-outline-secondary"
                            onClick={() => increaseQuantity(item.id)}
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* RIGHT SIDE - Order Summary */}
        <div className="col-md-5 p-5">
          <div className="card shadow-lg">
            <div className="card-body">
              <h4 className="card-title">Order Summary</h4>
              <hr />

              <p className="d-flex justify-content-between">
                <span>Subtotal:</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </p>
              <p className="d-flex justify-content-between">
                <span>Sales Tax (18%):</span>
                <span>₹{tax.toFixed(2)}</span>
              </p>
              <p className="d-flex justify-content-between text-danger">
                <span>Manual Discount:</span>
                <span>-₹{manualDiscount.toFixed(2)}</span>
              </p>
              <p className="d-flex justify-content-between text-danger">
                <span>Coupon Discount:</span>
                <span>-₹{couponDiscount.toFixed(2)}</span>
              </p>

              <h5 className="d-flex justify-content-between fw-bold">
                <span>Grand Total:</span>
                <span>₹{grandTotal.toFixed(2)}</span>
              </h5>
              <hr />

              {/* Manual Discounts */}
              <h6>Manual Discounts</h6>
              <div className="mb-3">
                {[10, 20, 30].map((d) => (
                  <button
                    key={d}
                    className="btn btn-outline-info btn-sm me-2"
                    onClick={() => setManualDiscount((subtotal * d) / 100)}
                  >
                    {d}%
                  </button>
                ))}
              </div>

              {/* Coupon Code */}
              <div className="input-group mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter coupon code"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                />
                <button className="btn btn-outline-primary" onClick={applyCoupon}>
                  Apply
                </button>
              </div>

              {/* Payment Methods */}
              <h6>Payment Options</h6>
              <div className="d-grid gap-2 mb-3">
                <button
                  className="btn btn-outline-success btn-sm"
                  onClick={() => setShowQR(!showQR)}
                >
                  {showQR ? "Hide QR" : "Show QR Code"}
                </button>

                {showQR && (
                  <div className="text-center p-3 border rounded">
                    <p className="mb-2 fw-bold">Scan & Pay with PhonePe</p>
                    <QRCodeCanvas
                      value={`upi://pay?pa=8367705728@ybl&pn=TastyBites&am=${grandTotal.toFixed(
                        2
                      )}&cu=INR`}
                      size={180}
                      includeMargin={true}
                    />
                    <p className="mt-2">
                      Pay <strong>₹{grandTotal.toFixed(2)}</strong> to{" "}
                      <span className="text-success">Tasty Bites</span>
                    </p>
                  </div>
                )}

                <button className="btn btn-outline-primary btn-sm">Card Payment</button>
                <button className="btn btn-outline-dark btn-sm">Cash on Delivery</button>
              </div>

              {/* ✅ Clear Cart Button */}
              <button className="btn btn-warning w-100 mb-2" onClick={clearCart}>
                Clear Cart
              </button>

              <button className="btn btn-success w-100">Check Out</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
