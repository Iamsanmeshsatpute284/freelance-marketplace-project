    import { useEffect, useState } from "react";

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch("http://localhost:5000/api/admin/users", {
      headers: {
        Authorization: token,
      },
    })
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 dark:text-white">
      <h1 className="text-3xl font-bold mb-6">Admin Panel</h1>

      <h2 className="text-xl font-semibold mb-4">All Users</h2>

      {users.map((user) => (
        <div
          key={user._id}
          className="bg-white p-4 rounded shadow mb-3"
        >
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Role:</strong> {user.role}</p>
        </div>
      ))}
    </div>
  );
}

export default AdminDashboard;
