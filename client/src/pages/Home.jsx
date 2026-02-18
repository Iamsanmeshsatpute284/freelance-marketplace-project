import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 dark:text-white">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white text-center py-20 px-6">
        <h1 className="text-5xl font-bold mb-6">
          The Future of Freelancing
        </h1>

        <p className="text-lg mb-8 max-w-2xl mx-auto">
          Hire skilled freelancers or find work opportunities easily.
          A powerful platform built with MERN Stack.
        </p>

        <button
          onClick={() => navigate("/jobs")}
          className="bg-white text-indigo-600 px-8 py-3 rounded-xl font-semibold hover:scale-105 transition"
        >
          Explore Jobs
        </button>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-10 bg-white text-center">
        <h2 className="text-3xl font-bold mb-10">
          Platform Highlights
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-gray-50 p-8 rounded-2xl shadow-md">
            <h3 className="text-4xl font-bold text-indigo-600">100+</h3>
            <p className="text-gray-600 mt-2">Jobs Posted</p>
          </div>

          <div className="bg-gray-50 p-8 rounded-2xl shadow-md">
            <h3 className="text-4xl font-bold text-purple-600">50+</h3>
            <p className="text-gray-600 mt-2">Active Freelancers</p>
          </div>

          <div className="bg-gray-50 p-8 rounded-2xl shadow-md">
            <h3 className="text-4xl font-bold text-green-600">98%</h3>
            <p className="text-gray-600 mt-2">Client Satisfaction</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-indigo-700 text-white text-center py-6">
        <p>© 2026 Freelance Marketplace | Built with MERN Stack</p>
      </footer>

    </div>
  );
}

export default Home;
