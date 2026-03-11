// File: frontend/src/pages/Landing.jsx

function Landing() {
  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-white mb-4">
          Loan Management System
        </h1>
        <p className="text-gray-400 text-lg mb-8">
          Manage your borrowers, loans, and payments in one place.
        </p>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-lg">
          Get Started
        </button>
      </div>
    </div>
  );
}

export default Landing;
