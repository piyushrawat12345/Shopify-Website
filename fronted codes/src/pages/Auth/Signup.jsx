
import React, { useState } from "react";
import { Form, Link, useNavigate } from "react-router-dom";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import axios from "axios";
import Footer from "../../components/Footer";

const baseUrl = import.meta.env.VITE_BASEURL;

const Signup = () => {
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState({
    isError: false,
    errorMessage: "",
  });

  const [pending, setPending] = useState(false);

  const navigate = useNavigate();

  const handleSignupForm = async (e) => {
    e.preventDefault();

    setPending(true);
    setError({
      isError: false,
      errorMessage: "",
    });

    try {
      const fullname = `${firstname} ${lastname}`.trim();
      console.log(fullname);
      

      const response = await axios.post(
        `${baseUrl}/auth/register`,
        {
          fullname,
          email,
          password,
        },
        {
          withCredentials: true,
        }
      );

      if (response.status === 201) {
        alert("Account created successfully!");
        navigate("/login", { replace: true });
      }
    } catch (err) {
      setError({
        isError: true,
        errorMessage:
          err.response?.data?.message ||
          err.message ||
          "Something went wrong",
      });
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-black">

      {/* Navbar */}
      <header className="flex items-center justify-between px-6 md:px-10 h-[90px] border-b border-gray-200">

        <div className="flex items-center gap-12">
          <Link to="/" className="text-3xl font-bold tracking-[5px]">
            DAWN
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-[16px]">
            <Link to="/products" className="flex items-center gap-2">
              Bags <span>⌄</span>
            </Link>

            <Link to="/shoes" className="flex items-center gap-2">
              Shoes <span>⌄</span>
            </Link>

            <Link to="/lookbook">Lookbook</Link>
          </nav>
        </div>

        <div className="flex items-center gap-8">

          {/* Search Icon */}
          <Link to="/search">
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m16 16 5 5" />
            </svg>
          </Link>

          {/* User Icon */}
          <Link to="/login">
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <circle cx="12" cy="7" r="4" />
              <path d="M4 21c0-5 3-8 8-8s8 3 8 8" />
            </svg>
          </Link>

        </div>
      </header>

      {/* Signup Section */}
      <main className="flex flex-col items-center pt-12 px-5 pb-16">

        <h2 className="text-4xl md:text-5xl font-normal mb-14">
          Create account
        </h2>

        {/* Registration Form */}
        <Form
          onSubmit={handleSignupForm}
          className="w-full max-w-[560px] flex flex-col gap-[25px]"
        >

          {/* Error Message */}
          {error.isError && (
            <div className="border-l-4 border-red-600 bg-red-100 text-red-700 p-3 rounded">
              {error.errorMessage}
            </div>
          )}

          {/* First Name */}
          <input
            type="text"
            placeholder="First name"
            value={firstname}
            onChange={(e) => setFirstname(e.target.value)}
            required
            className="w-full h-[59px] border border-gray-500 px-6 text-[17px] tracking-wide outline-none focus:border-black"
          />

          {/* Last Name */}
          <input
            type="text"
            placeholder="Last name"
            value={lastname}
            onChange={(e) => setLastname(e.target.value)}
            required
            className="w-full h-[59px] border border-gray-500 px-6 text-[17px] tracking-wide outline-none focus:border-black"
          />

          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full h-[59px] border border-gray-500 px-6 text-[17px] tracking-wide outline-none focus:border-black"
          />

          {/* Password */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              className="w-full h-[59px] border border-gray-500 px-6 pr-14 text-[17px] tracking-wide outline-none focus:border-black"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-5 top-1/2 -translate-y-1/2 text-xl"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
            </button>
          </div>

          {/* Create Button */}
          <div className="flex justify-center mt-6">
            <button
              type="submit"
              disabled={pending}
              className="bg-black text-white w-[153px] h-[58px] text-[17px] hover:bg-gray-800 transition duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {pending ? "Creating..." : "Create"}
            </button>
          </div>

          {/* Login Link */}
          <p className="text-center text-gray-500 mt-2">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-black underline font-medium"
            >
              Login
            </Link>
          </p>

        </Form>
      </main>

      <Footer />

    </div>
  );
};

export default Signup;