import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      navigate("/login");
    } else {
      setUser(storedUser);
      fetchOrders();
    }
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/orders");
      const data = await res.json();
      setOrders(data);
    } catch (error) {
      console.error("Error fetching orders", error);
    }
  };

  const updateStatus = async (id, newStatus) => {
    try {
      await fetch(`http://localhost:5000/api/orders/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: newStatus }),
      });

      fetchOrders();
    } catch (error) {
      console.error("Error updating status", error);
    }
  };

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (!user) return null;

  return (
    <div className="min-h-screen p-10 bg-gray-100">
      <div className="flex justify-between mb-8">
        <h1 className="text-3xl font-bold">
          Welcome, {user.name}
        </h1>

        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      <h2 className="text-2xl font-semibold mb-4">Orders</h2>

      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        <div className="grid gap-4">
          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-white p-6 rounded-xl shadow"
            >
              <h3 className="font-bold text-lg">
                {order.job?.title}
              </h3>

              <p>Client: {order.clientEmail}</p>
              <p>Amount: ₹{order.amount}</p>
              <p className="font-semibold">
                Status: {order.status}
              </p>

              <div className="mt-3 flex gap-2">
                <button
                  onClick={() => updateStatus(order._id, "In Progress")}
                  className="bg-yellow-500 text-white px-3 py-1 rounded"
                >
                  In Progress
                </button>

                <button
                  onClick={() => updateStatus(order._id, "Delivered")}
                  className="bg-blue-500 text-white px-3 py-1 rounded"
                >
                  Delivered
                </button>

                <button
                  onClick={() => updateStatus(order._id, "Completed")}
                  className="bg-green-600 text-white px-3 py-1 rounded"
                >
                  Completed
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
