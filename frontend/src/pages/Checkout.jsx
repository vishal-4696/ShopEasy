import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { fetchCart } from "../utils/api";

function Checkout() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [error, setError] = useState("");

  const [shippingAddress, setShippingAddress] = useState({
    fullName: user?.name || "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    country: "India",
  });

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    loadCart();
  }, [user]);

  const loadCart = async () => {
    try {
      const data = await fetchCart(user.token);

      if (data?.items?.length > 0) {
        setCart(data);
      } else {
        navigate("/cart");
      }
    } catch (error) {
      setError("Failed to load cart");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setShippingAddress({
      ...shippingAddress,
      [e.target.name]: e.target.value,
    });
  };

  const totalPrice = cart.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const handleOrder = async (e) => {
    e.preventDefault();

    if (placingOrder || cart.items.length === 0) return;

    setPlacingOrder(true);
    setError("");

    try {
      if (!user?.token) {
        navigate("/login");
        return;
      }

      const response = await fetch(
        "https://shopeasy-backend-3kyi.onrender.com/api/orders",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${user.token}`,
          },
          body: JSON.stringify({
            shippingAddress,
            paymentMethod: "COD",
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to place order");
      }

      navigate(`/order-success/${data.order._id}`);
    } catch (error) {
      setError(error.message);
    } finally {
      setPlacingOrder(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-xl text-gray-500">Loading checkout... ⏳</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen py-10">
      <div className="max-w-6xl mx-auto px-4">
        <button
          onClick={() => navigate("/cart")}
          className="text-blue-600 font-semibold mb-5"
        >
          ← Back to Cart
        </button>

        <h1 className="text-3xl font-bold text-gray-800 mb-8">Checkout</h1>

        <form
          onSubmit={handleOrder}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          <div className="lg:col-span-2 space-y-6">
            {/* Delivery Address */}

            <div className="bg-white rounded-2xl shadow p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-5">
                Delivery Address
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium mb-2">Full Name</label>

                  <input
                    type="text"
                    name="fullName"
                    value={shippingAddress.fullName}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    className="w-full border rounded-lg p-3"
                    required
                  />
                </div>

                <div>
                  <label className="block font-medium mb-2">Phone Number</label>

                  <input
                    type="tel"
                    name="phone"
                    value={shippingAddress.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    pattern="[0-9]{10}"
                    maxLength={10}
                    className="w-full border rounded-lg p-3"
                    required
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block font-medium mb-2">
                    Street Address
                  </label>

                  <textarea
                    name="address"
                    value={shippingAddress.address}
                    onChange={handleChange}
                    placeholder="House number, street and area"
                    rows={3}
                    className="w-full border rounded-lg p-3"
                    required
                  />
                </div>

                <div>
                  <label className="block font-medium mb-2">City</label>

                  <input
                    type="text"
                    name="city"
                    value={shippingAddress.city}
                    onChange={handleChange}
                    placeholder="Enter city"
                    className="w-full border rounded-lg p-3"
                    required
                  />
                </div>

                <div>
                  <label className="block font-medium mb-2">State</label>

                  <input
                    type="text"
                    name="state"
                    value={shippingAddress.state}
                    onChange={handleChange}
                    placeholder="Enter state"
                    className="w-full border rounded-lg p-3"
                    required
                  />
                </div>

                <div>
                  <label className="block font-medium mb-2">Pincode</label>

                  <input
                    type="text"
                    name="pincode"
                    value={shippingAddress.pincode}
                    onChange={handleChange}
                    placeholder="6-digit pincode"
                    pattern="[0-9]{6}"
                    maxLength={6}
                    className="w-full border rounded-lg p-3"
                    required
                  />
                </div>

                <div>
                  <label className="block font-medium mb-2">Country</label>

                  <input
                    type="text"
                    name="country"
                    value={shippingAddress.country}
                    readOnly
                    className="w-full border rounded-lg p-3 bg-gray-100"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}

            <div className="bg-white rounded-2xl shadow p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-5">
                Payment Method
              </h2>

              <div className="border-2 border-blue-500 bg-blue-50 rounded-xl p-4">
                <label className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="COD"
                    defaultChecked
                    className="w-5 h-5"
                  />

                  <span className="text-lg font-semibold">
                    Cash on Delivery
                  </span>
                </label>

                <p className="text-gray-600 mt-2 ml-8">
                  Pay when your order is delivered.
                </p>
              </div>
            </div>
          </div>

          {/* Order Summary */}

          <div>
            <div className="bg-white rounded-2xl shadow p-6 lg:sticky lg:top-6">
              <h2 className="text-xl font-bold text-gray-800 mb-5">
                Order Summary
              </h2>

              <div className="space-y-4">
                {cart.items.map((item) => (
                  <div
                    key={item.product}
                    className="flex items-center gap-3 border-b pb-4"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-14 object-cover rounded-lg"
                    />

                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800">
                        {item.name}
                      </h3>

                      <p className="text-sm text-gray-500">
                        Qty: {item.quantity}
                      </p>
                    </div>

                    <p className="font-semibold">
                      ₹{item.price * item.quantity}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-3 mt-5">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>₹{totalPrice}</span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Delivery Charges</span>
                  <span className="text-green-600 font-semibold">FREE</span>
                </div>

                <hr />

                <div className="flex justify-between text-xl font-bold">
                  <span>Total Amount</span>

                  <span className="text-blue-600">₹{totalPrice}</span>
                </div>
              </div>

              {error && (
                <p className="text-red-500 bg-red-50 rounded-lg p-3 mt-4">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={placingOrder || cart.items.length === 0}
                className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold text-lg hover:bg-blue-700 mt-6 disabled:opacity-50"
              >
                {placingOrder ? "Placing Order..." : "Place Order"}
              </button>

              <p className="text-sm text-gray-500 text-center mt-3">
                Pay ₹{totalPrice} on delivery
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Checkout;
