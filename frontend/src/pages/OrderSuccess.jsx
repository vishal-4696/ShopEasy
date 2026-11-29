import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function OrderSuccess() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    loadOrder();
  }, [user, id]);

  const loadOrder = async () => {
    try {
      const response = await fetch(
        `https://shopeasy-backend-3kyi.onrender.com/api/orders/${id}`,
        {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Order not found");
      }

      setOrder(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-xl text-gray-500">Loading order...</p>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="text-center py-20">
        <p className="text-red-500">{error || "Order not found"}</p>

        <button
          onClick={() => navigate("/")}
          className="bg-blue-600 text-white px-6 py-3 rounded-xl mt-5"
        >
          Go to Home
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen py-12 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow p-8">
        <div className="text-center">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-5xl mx-auto mb-5">
            ✓
          </div>

          <h1 className="text-3xl font-bold text-green-600 mb-3">
            Order Placed Successfully!
          </h1>

          <p className="text-gray-500 mb-6">
            Thank you for shopping with ShopEasy.
          </p>
        </div>

        <div className="bg-gray-50 rounded-xl p-5 space-y-3 mb-6">
          <div>
            <p className="text-gray-500 text-sm">Order ID</p>

            <p className="font-semibold break-all">{order._id}</p>
          </div>

          <div className="flex justify-between">
            <span>Order Status</span>

            <span className="text-green-600 font-semibold">
              {order.orderStatus}
            </span>
          </div>

          <div className="flex justify-between">
            <span>Payment Method</span>

            <span className="font-semibold">Cash on Delivery</span>
          </div>

          <div className="flex justify-between">
            <span>Payment Status</span>

            <span className="text-orange-500 font-semibold">
              {order.paymentStatus}
            </span>
          </div>

          <hr />

          <div className="flex justify-between text-xl font-bold">
            <span>Total Amount</span>

            <span className="text-blue-600">₹{order.totalAmount}</span>
          </div>
        </div>

        <div className="border rounded-xl p-5 mb-6">
          <h2 className="text-lg font-bold mb-3">Delivery Address</h2>

          <p className="font-semibold">{order.shippingAddress.fullName}</p>

          <p>{order.shippingAddress.address}</p>

          <p>
            {order.shippingAddress.city}, {order.shippingAddress.state}
          </p>

          <p>
            {order.shippingAddress.pincode}, {order.shippingAddress.country}
          </p>

          <p className="mt-2">Phone: {order.shippingAddress.phone}</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => navigate("/")}
            className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700"
          >
            Continue Shopping
          </button>

          <button
            onClick={() => navigate("/myorders")}
            className="flex-1 border border-blue-600 text-blue-600 py-3 rounded-xl font-semibold hover:bg-blue-50"
          >
            View My Orders
          </button>
        </div>
      </div>
    </div>
  );
}

export default OrderSuccess;
