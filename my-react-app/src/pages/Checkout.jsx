import React, { useState } from "react";
import { useSelector } from "react-redux";
import PageHeader from "../assets/components/PageHeader";

function Checkout() {
  const cartItems = useSelector((state) => state.cart.items);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    console.log("Order Info:", form);
    console.log("Cart Items:", cartItems);
    alert("Order placed successfully! (Demo)");
  };

  return (
    <>
      <PageHeader
        title="Checkout"
        subtitle="Complete your order by filling the details below"
      />

      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-10">

          {/* Billing Details */}
          <form
            onSubmit={handlePlaceOrder}
            className="border rounded-lg p-6 space-y-4"
          >
            <h2 className="text-xl font-semibold mb-4">
              Billing Details
            </h2>

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              required
              onChange={handleChange}
              className="w-full border p-3 rounded"
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              required
              onChange={handleChange}
              className="w-full border p-3 rounded"
            />

            <textarea
              name="address"
              placeholder="Delivery Address"
              rows="4"
              required
              onChange={handleChange}
              className="w-full border p-3 rounded"
            />

            <button
              type="submit"
              className="w-full bg-black text-white py-3 rounded hover:bg-gray-800"
            >
              Place Order
            </button>
          </form>

          {/* Order Summary */}
          <div className="border rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">
              Order Summary
            </h2>

            {cartItems.length === 0 ? (
              <p className="text-gray-500">
                Your cart is empty.
              </p>
            ) : (
              <>
                <div className="space-y-3">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex justify-between text-sm"
                    >
                      <span>
                        {item.title} × {item.quantity}
                      </span>
                      <span>
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <hr className="my-4" />

                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Checkout;

