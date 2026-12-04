
import React, { useState } from "react";
import { Form, Link, useNavigate } from "react-router-dom";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";
import Footer from "../../components/Footer";

const baseUrl = import.meta.env.VITE_BASEURL;

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState({
    isError: false,
    errorMessage: "",
  });

  const [pending, setPending] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLoginForm = async (e) => {
    e.preventDefault();

    setPending(true);
    setError({
      isError: false,
      errorMessage: "",
    });

    try {
      const response = await axios.post(
        `${baseUrl}/auth/login`,
        {
          email,
          password,
        },
        {
          withCredentials: true,
        }
      );

      if (response.status === 200) {
        console.log(response.data);

        login(response.data.user);

        navigate("/cart", { replace: true });
      }
    } catch (err) {
      setError({
        isError: true,
        errorMessage:
          err.response?.data?.message ||
          err.message ||
          "Login failed. Please try again.",
      });
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-black">

      {/* Navbar */}
      <header className="h-28 border-y border-gray-200 flex items-center justify-between px-8 md:px-10">

        {/* Logo and Navigation */}
        <div className="flex items-center gap-12">

          <Link
            to="/"
            className="text-3xl font-bold tracking-[0.2em]"
          >
            DAWN
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-base tracking-wide">
            <Link to="/products" className="hover:opacity-60">
              Bags⌄
            </Link>

            <Link to="/shoes" className="hover:opacity-60">
              Shoes⌄
            </Link>

            <Link to="/lookbook" className="hover:opacity-60">
              Lookbook
            </Link>
          </nav>

        </div>

        {/* Header Icons */}
        <div className="flex items-center gap-7">

          {/* Search */}
          <Link to="/search" aria-label="Search">
            <svg
              viewBox="0 0 24 24"
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
            >
              <circle cx="10.5" cy="10.5" r="7.5" />
              <path d="m16 16 6 6" />
            </svg>
          </Link>

          {/* Account */}
          <Link to="/login" aria-label="Account">
            <svg
              viewBox="0 0 24 24"
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
            >
              <circle cx="12" cy="6.5" r="4" />
              <path d="M3 21c0-5 3.5-8 9-8s9 3 9 8z" />
            </svg>
          </Link>

          {/* Shopping Bag */}
          <Link to="/cart" aria-label="Shopping bag">
            <svg
              viewBox="0 0 24 24"
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
            >
              <path d="M3 4h18l-1 17H4L3 4Z" />
              <path d="M8 4v4a4 4 0 0 0 8 0V4" />
            </svg>
          </Link>

        </div>
      </header>

      {/* Login Section */}
      <main className="flex flex-col items-center px-5 pt-14 pb-16">

        <h2 className="text-4xl md:text-5xl font-normal mb-14">
          Login
        </h2>

        <div className="w-full max-w-[560px]">

          {/* Shop Login */}
          <Link
            to="/"
            className="flex items-center justify-center mx-auto bg-[#5031ee] hover:bg-[#4025d0] text-white font-semibold text-lg w-[265px] h-[68px] transition"
          >
            Sign in with shop
          </Link>

          <p className="text-center text-gray-700 my-6">
            or
          </p>

          {/* Login Form */}
          <Form
            onSubmit={handleLoginForm}
            className="w-full"
          >

            {/* Error Message */}
            {error.isError && (
              <div className="border-l-4 border-red-600 bg-red-100 text-red-700 p-3 rounded mb-6">
                {error.errorMessage}
              </div>
            )}

            {/* Email */}
            <input
              type="email"
              id="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full h-[59px] border border-gray-500 px-6 text-lg tracking-wide outline-none focus:border-black mb-6"
            />

            {/* Password */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full h-[59px] border border-gray-500 px-6 pr-14 text-lg tracking-wide outline-none focus:border-black"
              />

              {/* Show / Hide Password */}
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-5 top-1/2 -translate-y-1/2 cursor-pointer"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <FaRegEye size={22} />
                ) : (
                  <FaRegEyeSlash size={22} />
                )}
              </button>
            </div>

            {/* Forgot Password */}
            <div className="mt-5">
              <Link
                to="/forgot-password"
                className="underline underline-offset-4 text-base"
              >
                Forgot your password?
              </Link>
            </div>

            {/* Sign In */}
            <div className="flex justify-center mt-14">
              <button
                type="submit"
                disabled={pending}
                className="bg-[#111111] hover:bg-gray-700 text-white w-[153px] h-[60px] text-lg transition disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {pending ? "Signing in..." : "Sign in"}
              </button>
            </div>

            {/* Create Account */}
            <div className="text-center mt-6">
              <Link
                to="/signup"
                className="underline underline-offset-4 text-base"
              >
                Create account
              </Link>
            </div>

          </Form>
        </div>
      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
};

export default Login;
