import { Link } from "react-router-dom";
import React from "react";
import {
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaTiktok,
  FaXTwitter,
  FaCcVisa,
  FaCcMastercard,
  FaCcAmex,
  FaCcPaypal,
  FaCcDiscover,
} from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="w-full text-black px-6 md:px-12 lg:px-20 pt-16 pb-6">

      {/* Main Footer */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-14">

        {/* Quick Links */}
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold mb-2">Quick links</h3>
          <Link to="#" className="text-sm text-gray-600 hover:text-black transition">Bags</Link>
          <Link to="#" className="text-sm text-gray-600 hover:text-black transition">Shoes</Link>
          <Link to="#" className="text-sm text-gray-600 hover:text-black transition">Lookbook</Link>
        </div>

        {/* Info */}
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold mb-2">Info</h3>
          <Link to="#" className="text-sm text-gray-600 hover:text-black transition">About</Link>
          <Link to="#" className="text-sm text-gray-600 hover:text-black transition">Contact us</Link>
          <Link to="#" className="text-sm text-gray-600 hover:text-black transition">Shipping policy</Link>
          <Link to="#" className="text-sm text-gray-600 hover:text-black transition">Blog</Link>
        </div>

        {/* Mission */}
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold mb-2">Our mission</h3>
          <p className="text-sm text-gray-600 leading-7 max-w-[220px]">
            Quality materials, good designs, craftsmanship and sustainability.
          </p>
        </div>

        {/* Newsletter */}
        
        {/* Newsletter + Social Media */}
        <div className="flex flex-col md:flex-row lg:col-span-2 justify-between items-start md:items-center gap-8 pt-15">

        {/* Newsletter - Left Side */}
        <div className="flex flex-col">
        <h3 className="text-sm font-semibold">
          Subscribe to our emails
        </h3>

      <div className="relative max-w-md w-full pt-5">

      <input
        type="email"
        placeholder="Email"
        className="w-110 bg-transparent border border-gray-400 rounded-md px-4 py-3  outline-none text-sm placeholder:text-gray-500 focus:border-black"
      />

      <button
        aria-label="Subscribe"
        className="absolute right-4 top-[calc(50%+10px)] -translate-y-1/2 text-xl hover:translate-x-1 transition-transform"
      >
        →
      </button>

    </div>
  </div>

  {/* Social Media - Right Side */}
  <div className="flex items-center gap-5 text-lg pl-140 pt-10">

    <Link to="#" aria-label="Facebook" className="hover:opacity-50 transition">
      <FaFacebook />
    </Link>

    <Link to="#" aria-label="Instagram" className="hover:opacity-50 transition">
      <FaInstagram />
    </Link>

    <Link to="#" aria-label="YouTube" className="hover:opacity-50 transition">
      <FaYoutube />
    </Link>

    <Link to="#" aria-label="TikTok" className="hover:opacity-50 transition">
      <FaTiktok />
    </Link>

    <Link to="#" aria-label="X" className="hover:opacity-50 transition">
      <FaXTwitter />
    </Link>

  </div>

</div>


      </div>

      {/* Bottom Footer */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mt-20 pt-8 border-t border-gray-300">

        {/* Country / Region */}
        <div className="flex flex-col gap-3">
          <label className="text-xs font-medium">Country/region</label>

          <select
            defaultValue="Canada"
            className="bg-transparent border border-gray-400 rounded-md px-4 py-2 text-sm outline-none cursor-pointer"
          >
            <option value="Canada">Canada | CAD $</option>
            <option value="USA">United States | USD $</option>
            <option value="India">India | INR ₹</option>
            <option value="UK">United Kingdom | GBP £</option>
          </select>
        </div>

        {/* Payment Methods */}
        <div className="flex flex-wrap items-center gap-3 text-2xl">
          <FaCcVisa/>
          <FaCcMastercard />
          <FaCcAmex />
          <FaCcPaypal />
          <span className="text-sm font-bold border border-gray-500 rounded px-2 py-1">D</span>
          <FaCcDiscover />
        </div>

      </div>

      {/* Copyright */}
      <div className="mt-10 text-xs text-gray-500">
        © 2026 Your Store. All rights reserved.
      </div>

    </footer>
  );
};

export default Footer;
