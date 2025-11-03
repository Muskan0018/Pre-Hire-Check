import React from "react";
import { motion } from "framer-motion";

function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6">
      
      {/* Hero Section */}
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl font-bold mb-4 text-center"
      >
        Welcome to <span className="text-yellow-300">Your Website</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="text-lg text-center max-w-2xl"
      >
        🚀 This is a modern landing page built with React + Vite + Framer Motion.  
        Everything is responsive, clean, and ready for production-level projects.
      </motion.p>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="mt-8 flex gap-4"
      >
        <button className="px-6 py-3 bg-yellow-400 text-black rounded-xl shadow-lg hover:scale-105 transition">
          Get Started
        </button>
        <button className="px-6 py-3 border border-white rounded-xl shadow-lg hover:bg-white hover:text-black transition">
          Learn More
        </button>
      </motion.div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-4 text-sm opacity-70"
      >
        © 2025 Your Company | All rights reserved
      </motion.footer>
    </div>
  );
}

export default Home;