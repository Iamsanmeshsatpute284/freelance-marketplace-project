import { useState } from "react";
import { useNavigate } from "react-router-dom";

function PostJob() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [budget, setBudget] = useState("");
  const [location, setLocation] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/jobs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify({
          title,
          description,
          budget,
          location,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
      } else {
        alert("Job Posted Successfully!");
        navigate("/jobs");
      }
    } catch (error) {
      console.error(error);
      alert("Server error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-md w-96"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">Post a Job</h2>

        <input
          type="text"
          placeholder="Job Title"
          className="w-full mb-3 p-2 border rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Description"
          className="w-full mb-3 p-2 border rounded"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Budget"
          className="w-full mb-3 p-2 border rounded"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Location"
          className="w-full mb-4 p-2 border rounded"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
        />

        <button
          type="submit"
          className="w-full bg-green-600 text-white p-3 rounded-lg hover:bg-green-700"
        >
          Post Job
        </button>
      </form>
    </div>
  );
}

export default PostJob;
