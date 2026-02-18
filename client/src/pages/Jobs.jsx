import { useEffect, useState } from "react";
import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe("pk_test_your_publishable_key_here");

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetch("http://localhost:5000/api/jobs")
      .then((res) => res.json())
      .then((data) => setJobs(data));
  }, []);

  const handlePayment = async (job) => {
    const stripe = await stripePromise;

    const res = await fetch(
      "http://localhost:5000/api/payments/create-checkout-session",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobId: job._id,
          amount: job.budget,
          clientEmail: user.email,
        }),
      }
    );

    const data = await res.json();

    await stripe.redirectToCheckout({
      sessionId: data.id,
    });
  };

  return (
    <div className="min-h-screen p-10 bg-gray-100">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Available Jobs
      </h1>

      <div className="grid gap-4">
        {jobs.map((job) => (
          <div
            key={job._id}
            className="bg-white p-6 rounded-xl shadow-md"
          >
            <h2 className="text-xl font-semibold">{job.title}</h2>
            <p>{job.description}</p>
            <p className="font-bold">₹{job.budget}</p>

            {user?.role === "Client" && (
              <button
                onClick={() => handlePayment(job)}
                className="mt-3 bg-purple-600 text-white px-4 py-2 rounded"
              >
                Pay & Order
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Jobs;
