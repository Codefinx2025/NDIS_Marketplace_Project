
"use client";

import { useState } from "react";
import Link from "next/link";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert(`Email: ${email}\nLogin form submitted!`);
};

  return (
    <main className="min-h-screen bg-[#F5F8F5] flex items-center justify-center p-5">

      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden grid md:grid-cols-2">

        {/* Left Side */}
        <div className="bg-[#124D3A] text-white p-10 md:p-14 flex flex-col justify-between">

          <div>
            <h2 className="text-2xl font-bold">
              CareLink
            </h2>

            <p className="text-green-100 text-sm mt-2">
              NDIS Marketplace
            </p>
          </div>

          <div className="my-12">
            <h1 className="text-4xl font-bold leading-tight mb-5">
              Connecting People.
              <br />
              Creating Possibilities.
            </h1>

            <p className="text-green-100 leading-7">
              Find trusted disability support services
              and connect with the right people for your
              support journey.
            </p>
          </div>

          <p className="text-green-200 text-sm">
            © 2026 CareLink. All rights reserved.
          </p>

        </div>

        {/* Right Side - Login Form */}
        <div className="p-8 md:p-14 flex flex-col justify-center">

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              Welcome Back!
            </h2>

            <p className="text-gray-500 mt-2">
              Please enter your details to sign in.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-700"
              />
            </div>

            {/* Password */}
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-semibold text-gray-700">
                  Password
                </label>

                <Link
                  href="/forgot-password"
                  className="text-sm text-green-700 hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-20 outline-none focus:ring-2 focus:ring-green-700"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-3 text-sm text-green-700"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="remember"
                className="accent-green-800"
              />

              <label htmlFor="remember" className="text-sm text-gray-600">
                Remember me
              </label>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-[#124D3A] hover:bg-[#0B382A] text-white font-semibold py-3 rounded-lg transition"
            >
              Sign In
            </button>

          </form>

          <div className="text-center mt-8">
            <p className="text-sm text-gray-500">
              Don't have an account?{" "}
              <Link
                href="/signup"
                className="text-green-800 font-semibold hover:underline"
              >
                Create Account
              </Link>
            </p>
          </div>

        </div>
      </div>

    </main>
  );
}
