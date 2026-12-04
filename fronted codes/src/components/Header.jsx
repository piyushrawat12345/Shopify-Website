
import React, { useState } from "react";
import { Link } from "react-router-dom";
//import { useNavigate } from "react-router-dom";
import {
  FaShoppingBag,
  FaBars,
  FaTimes,
  FaSearch,
  FaUser
} from "react-icons/fa";
import { MdKeyboardArrowDown } from "react-icons/md";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";


const Header = () => {
  const [open, setOpen] = useState(null);
  const [activeMenu, setActiveMenu] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  const navLinks = [
    { name: "Bags", path: "/collections/bags" },
    { name: "Shoes", path: "/collections/shoes" },
    { name: "Lookbook", path: "/pages/lookbook" },
  ];

  return (
    <header className="bg-white px-6 md:px-12 py-5">

      {/* Announcement */}
      <div className="text-center text-xs tracking-wide mb-10">
        Free Shipping Available on All Orders!
      </div>

      <div className="flex justify-start">

        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-bold pl-15 pr-11"
        >
          MY DAWN
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:block">
  <ul className="flex items-center gap-9 text-lg text-gray-700 ">

    {/* Bags Dropdown */}
    <li className="relative py-2">

      <div className="flex items-center">

        <Link
          to="#"
          className="hover:underline underline-offset-8 hover:text-black"
        >
          Bags
        </Link>

        <span
          className="cursor-pointer"
          onClick={() =>
            setActiveMenu(activeMenu === "Bags" ? null : "Bags")
          }
        >
          {activeMenu === "Bags" ? (
            <MdOutlineKeyboardArrowUp size={22} />
          ) : (
            <MdKeyboardArrowDown size={22} />
          )}
        </span>

      </div>

      {activeMenu === "Bags" && (
        <div className="absolute left-0 top-full z-50 w-64 bg-white px-8 py-6 shadow-lg">
          <ul className="space-y-6 text-gray-500">

            <li><Link to="/shopall" className="hover:text-black">Shop all</Link></li>
            <li><Link to="/totebags" className="hover:text-black">Tote bags</Link></li>
            <li><Link to="/shoulderbags" className="hover:text-black">Shoulder bags</Link></li>
            <li><Link to="/crossbodybags" className="hover:text-black">Crossbody bags</Link></li>
            <li><Link to="/tophandlebags" className="hover:text-black">Top Handle bags</Link></li>
            <li><Link to="/minibags" className="hover:text-black">Mini bags</Link></li>

          </ul>
        </div>
      )}

    </li>

    {/* Shoes Dropdown */}
    <li className="relative py-2">

      <div className="flex items-center gap-1">

        <Link
          to="#"
          className="hover:underline underline-offset-8 hover:text-black"
        >
          Shoes
        </Link>

        <span
          className="cursor-pointer"
          onClick={() =>
            setActiveMenu(activeMenu === "Shoes" ? null : "Shoes")
          }
        >
          {activeMenu === "Shoes" ? (
            <MdOutlineKeyboardArrowUp size={22} />
          ) : (
            <MdKeyboardArrowDown size={22} />
          )}
        </span>

      </div>

      {activeMenu === "Shoes" && (
        <div className="absolute left-0 top-full z-50 w-64 bg-white px-8 py-6 shadow-lg">
          <ul className="space-y-6 text-gray-500">

            <li><Link to="/shopallshoes" className="hover:text-black">Shop all</Link></li>
            <li><Link to="/sandals" className="hover:text-black">Sandals</Link></li>
            <li><Link to="/boots" className="hover:text-black">Boots</Link></li>
          </ul>
        </div>
      )}

    </li>

    {/* Lookbook */}
    <li>
      <a
        href="/lookbook"
        className="hover:underline underline-offset-8 hover:text-black"
      >
        Lookbook
      </a>
    </li>

  </ul>
</nav>

        {/* Icons */}
        <div className="hidden md:flex gap-6 items-center pl-150">
          <button aria-label="Search" onClick={() => setShowSearch(!showSearch)}
          className="text-xl cursor-pointer"
          >
        <FaSearch />
        </button>

      {/* Search Input */}
      {showSearch && (
        <input
        type="text"
        placeholder="Search products..."
        className="border border-gray-300 rounded-md px-3 py-2 outline-none"
       />
      )}


          <Link to="/login" aria-label="Account">
            <FaUser />
          </Link>

          <Link to="/cart" aria-label="Shopping cart">
            <FaShoppingBag />
          </Link>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-xl"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>

      </div>

      {/* Mobile Menu */}
      {open && (
        <nav className="md:hidden flex flex-col gap-5 pt-7 pb-3">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setOpen(false)}
              className="text-sm hover:text-[#b58b58]"
            >
              {link.name}
            </Link>
          ))}

          <Link
            to="/cart"
            onClick={() => setOpen(false)}
          >
            Shopping Cart
          </Link>
        </nav>
      )}

    </header>
  );
};

export default Header;
