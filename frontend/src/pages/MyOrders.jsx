import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function MyOrders() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    loadOrders();
  }, [user]);

  const loadOrders = async () => {
    try {
      const response = await fetch(
        "https://shopeasy-backend-3kyi.onrender.com/api/orders/myorders",
        {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load orders");
      }

      setOrders(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Placed":
        return "bg-blue-100 text-blue-600";
      case "Processing":
        return "bg-yellow-100 text-yellow-600";
      case "Shipped":
        return "bg-purple-100 text-purple-600";
      case "Delivered":
        return "bg-green-100 text-green-600";
      case "Cancelled":
        return "bg-red-100 text-red-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-xl text-gray-500">Loading orders...</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen py-10">
      <div className="max-w-5xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">My Orders 📦</h1>

        {error ? (
          <div className="bg-red-50 text-red-600 rounded-xl p-5">{error}</div>
        ) : orders.length === 0 ? (
          <div className="bg-white rounded-2xl shadow p-10 text-center">
            <p className="text-5xl mb-4">📦</p>

            <h2 className="text-xl font-semibold mb-3">No orders yet</h2>

            <p className="text-gray-500 mb-5">
              Start shopping to place your first order.
            </p>

            <button
              onClick={() => navigate("/")}
              className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order._id}
                className="bg-white rounded-2xl shadow overflow-hidden"
              >
                {/* Order Header */}

                <div className="bg-gray-50 p-5 border-b flex flex-wrap justify-between items-center gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Order ID</p>

                    <p className="font-semibold break-all">{order._id}</p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">Order Date</p>

                    <p className="font-semibold">
                      {new Date(order.createdAt).toLocaleDateString("en-IN")}
                    </p>
                  </div>

                  <span
                    className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(order.orderStatus)}`}
                  >
                    {order.orderStatus}
                  </span>
                </div>

                {/* Ordered Products */}

                <div className="p-5 space-y-4">
                  {order.items.map((item) => (
                    <div
                      key={item._id || item.product}
                      className="flex items-center gap-4 border-b pb-4"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded-xl"
                      />

                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800">
                          {item.name}
                        </h3>

                        <p className="text-gray-500">
                          Quantity: {item.quantity}
                        </p>

                        <p className="text-blue-600 font-semibold">
                          ₹{item.price}
                        </p>
                      </div>

                      <p className="font-bold text-gray-800">
                        ₹{item.price * item.quantity}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Payment Details */}

                <div className="px-5 pb-5">
                  <div className="bg-gray-50 rounded-xl p-4 space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Payment Method</span>

                      <span className="font-semibold">Cash on Delivery</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-600">Payment Status</span>

                      <span
                        className={`font-semibold ${
                          order.paymentStatus === "Paid"
                            ? "text-green-600"
                            : "text-orange-500"
                        }`}
                      >
                        {order.paymentStatus}
                      </span>
                    </div>

                    <hr />

                    <div className="flex justify-between text-xl font-bold">
                      <span>Total Amount</span>

                      <span className="text-blue-600">
                        ₹{order.totalAmount}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Delivery Address */}

                <div className="px-5 pb-5">
                  <h3 className="font-bold text-gray-800 mb-2">
                    Delivery Address
                  </h3>

                  <div className="text-gray-600 text-sm">
                    <p className="font-semibold">
                      {order.shippingAddress.fullName}
                    </p>

                    <p>{order.shippingAddress.address}</p>

                    <p>
                      {order.shippingAddress.city},{" "}
                      {order.shippingAddress.state}
                      {" - "}
                      {order.shippingAddress.pincode}
                    </p>

                    <p>{order.shippingAddress.country}</p>

                    <p>Phone: {order.shippingAddress.phone}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyOrders;
