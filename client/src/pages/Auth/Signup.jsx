import React from "react";
import { Link } from "react-router-dom";

const Signup = () => {
  return (
    <div className="flex min-h-screen bg-slate-900">
      {/* Left Side */}
      <div className="hidden lg:flex w-1/2 bg-[#3E9E8C] text-white flex-col justify-center items-center px-12">
        <h1 className="text-4xl font-bold mb-4 font-display">Join AI Invoice Today</h1>
        <p className="text-lg text-gray-100 text-center leading-relaxed">
          Start managing your business smarter and faster with AI-powered invoicing.
        </p>
      </div>

      {/* Right Side */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-10">
        <div className="w-full max-w-md bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-700">
          <h2 className="text-3xl font-bold text-[#3E9E8C] mb-6 text-center font-display">
            Create an Account
          </h2>

          <form className="space-y-5">
            <div>
              <label className="block mb-2 text-gray-300 font-medium">Name</label>
              <input
                type="text"
                placeholder="Your full name"
                className="w-full border border-slate-600 bg-slate-700 text-gray-200 rounded-md px-4 py-2 focus:outline-none focus:border-[#3E9E8C] focus:ring-1 focus:ring-[#3E9E8C] transition"
              />
            </div>

            <div>
              <label className="block mb-2 text-gray-300 font-medium">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                autoComplete="off"
                className="w-full border border-slate-600 bg-slate-700 text-gray-200 rounded-md px-4 py-2 focus:outline-none focus:border-[#3E9E8C] focus:ring-1 focus:ring-[#3E9E8C] transition"
              />
            </div>

            <div>
              <label className="block mb-2 text-gray-300 font-medium">Password</label>
              <input
                type="password"
                placeholder="Create a password"
                className="w-full border border-slate-600 bg-slate-700 text-gray-200 rounded-md px-4 py-2 focus:outline-none focus:border-[#3E9E8C] focus:ring-1 focus:ring-[#3E9E8C] transition"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#3E9E8C] text-white py-2.5 rounded-md font-semibold hover:bg-[#2d7a6a] transition duration-200 shadow-md hover:shadow-[#3E9E8C]/30"
            >
              Sign Up
            </button>
          </form>

          <p className="text-center mt-6 text-gray-400 text-sm">
            Already have an account?{" "}
            <Link to="/login" className="text-[#3E9E8C] font-semibold hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
