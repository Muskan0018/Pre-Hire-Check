import React from "react";
import { Link } from "react-router-dom";

export default function WelcomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <div className="bg-white rounded-2xl shadow-lg p-10 text-center max-w-md w-full">
        <h1 className="text-3xl font-bold mb-4 text-gray-800">
          🎉 Welcome to Our Website!
        </h1>
        <p className="text-gray-600 mb-8">
          Your account has been created successfully.
        </p>

        <Link
          to="/login"
          className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl shadow transition"
        >
          Go to Login
        </Link>
      </div>
    </div>
  );
}
