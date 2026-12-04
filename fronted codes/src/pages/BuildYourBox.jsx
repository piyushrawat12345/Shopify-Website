
import React, { useState } from "react";
import { Link } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "Luxury Handbag",
    price: 2000,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa"
  },
  {
    id: 2,
    name: "Classic Shoes",
    price: 3000,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2"
  },
  {
    id: 3,
    name: "Fashion Sunglasses",
    price: 1000,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083"
  },
  {
    id: 4,
    name: "Leather Wallet",
    price: 1500,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93"
  },
  {
    id: 5,
    name: "Luxury Watch",
    price: 4000,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314"
  },
  {
    id: 6,
    name: "Shoulder Bag",
    price: 2500,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3"
  }
];

const BuildYourBox = () => {
  const [selected, setSelected] = useState([]);
  const [message, setMessage] = useState("");

  const toggleProduct = (product) => {
    setSelected((previous) => {
      const exists = previous.some(
        (item) => item.id === product.id
      );

      if (exists) {
        return previous.filter(
          (item) => item.id !== product.id
        );
      }

      if (previous.length >= 3) {
        setMessage("You can select only 3 products.");
        return previous;
      }

      setMessage("");
      return [...previous, product];
    });
  };

  const totalPrice = selected.reduce(
    (total, product) => total + product.price,
    0
  );

  const addBoxToCart = () => {
    if (selected.length !== 3) {
      setMessage("Please select exactly 3 products.");
      return;
    }

    const boxId = `LUXORA-${Date.now()}`;

    const box = {
      boxId,
      name: "Custom Fashion Box",
      products: selected,
      totalPrice
    };

    const existingCart = JSON.parse(
      localStorage.getItem("luxoraCart") || "[]"
    );

    localStorage.setItem(
      "luxoraCart",
      JSON.stringify([...existingCart, box])
    );

    setMessage("Your box has been added successfully!");

    window.location.href = "/cart";
  };

  return (
    <section className="bg-[#f7f4ee] min-h-screen px-6 md:px-16 py-16">

      {/* Heading */}
      <div className="text-center mb-14">

        <p className="tracking-[4px] text-xs text-[#b58b58]">
          CREATE YOUR OWN STYLE
        </p>

        <h1 className="text-4xl md:text-6xl font-medium mt-5">
          Build Your Box
        </h1>

        <p className="text-gray-600 mt-5">
          Select any three products for your custom box.
        </p>

      </div>

      {/* Selection Count */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-xl font-semibold">
          Choose Your Products
        </h2>

        <p className="font-semibold">
          {selected.length} / 3 Selected
        </p>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

        {products.map((product) => {
          const isSelected = selected.some(
            (item) => item.id === product.id
          );

          return (
            <div
              key={product.id}
              onClick={() => toggleProduct(product)}
              className={`bg-white p-4 cursor-pointer border-2 transition ${
                isSelected
                  ? "border-black"
                  : "border-transparent"
              }`}
            >

              <img
                src={product.image}
                alt={product.name}
                className="w-full h-64 object-cover"
              />

              <div className="flex justify-between items-center mt-5">

                <div>
                  <h3 className="font-semibold">
                    {product.name}
                  </h3>

                  <p className="text-gray-600 mt-2">
                    ₹{product.price.toLocaleString("en-IN")}
                  </p>
                </div>

                <button
                  className={`px-4 py-2 text-sm ${
                    isSelected
                      ? "bg-black text-white"
                      : "border border-black"
                  }`}
                >
                  {isSelected ? "✓ Selected" : "+ Select"}
                </button>

              </div>

            </div>
          );
        })}

      </div>

      {/* Box Summary */}
      <div className="max-w-xl mx-auto bg-white p-8 mt-14 text-center">

        <h2 className="text-3xl font-semibold">
          Your Custom Box
        </h2>

        <p className="mt-5">
          Selected Products: {selected.length}/3
        </p>

        <p className="text-2xl font-bold mt-5">
          Total: ₹{totalPrice.toLocaleString("en-IN")}
        </p>

        {message && (
          <p className="text-sm mt-5 text-green-700">
            {message}
          </p>
        )}

        <button
          onClick={addBoxToCart}
          disabled={selected.length !== 3}
          className="w-full bg-black text-white py-4 mt-7 hover:bg-[#b58b58] transition disabled:bg-gray-400"
        >
          ADD BOX TO CART
        </button>

        <Link
          to="/"
          className="block mt-5 text-sm underline"
        >
          Continue Shopping
        </Link>

      </div>

    </section>
  );
};

export default BuildYourBox;
