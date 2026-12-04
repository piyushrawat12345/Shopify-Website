
import React, { useState, useEffect } from "react";
import axios from "axios";
import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const baseurl = import.meta.env.VITE_BASEURL;
  console.log(baseurl);

useEffect(() => {
  const getAllProducts = async () => {
    try {
      setLoading(true);
      setError("");

      console.log("API URL:", `${baseurl}/products`);

      const response = await axios.get(
        `${baseurl}/products`,
        {
          withCredentials: true,
        }
      );

      console.log("Full API Response:", response.data);

      // Handle different backend response formats
      const productData =response.data.products
        // response.data.products ||
        // response.data.data?.products ||
        // response.data.data ||
        // response.data;

      if (Array.isArray(productData)) {
        setProducts(productData);
        console.log(products);
        
      } else {
        console.log("Invalid product data:", productData);
        setProducts([]);
        setError("Products data format is incorrect");
      }

       console.log("procut hai",products);

    } catch (err) {
      console.log("Product Fetch Error:", err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Failed to fetch products"
      );
    } finally {
      setLoading(false);
    }
  };

  if (baseurl) {
    getAllProducts();
  } else {
    setError("VITE_BASEURL is not configured");
  }
}, [baseurl]);


const testimonials = [
  {
    logo: "REFINERY29",
    quote:
      '"The leather is sourced from environmentally friendly tanneries in Italy, France, and Turkey, where Rure is based and everything is assembled by hand."',
  },
  {
    logo: "THE CUT",
    quote:
      '"All too often, we\'re forced to pick: style, or sustainability. Recently, more designers have been making environmental impact a top priority"',
  },
];
const [playVideo, setPlayVideo] = useState(false);
const videoId = "0Fxgx6xYKOY";
  return (
    <main>
      {/* Hero Section */}
      <Hero />

      {/* Heading Section */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-4xl font-normal">
          Obsessive Attention. Intelligent Effort.
        </h2>

        <p className="mt-4 text-gray-500">
          Functional handbags made of luxurious materials
          to improve people's lives in small but mighty ways.
        </p>
      </section>

      {/* Products Section */}
      <section className="px-6 py-10">
        <h2 className="text-3xl text-center mb-10">
          Our Products
        </h2>

        {loading && (
          <h2 className="text-center text-lg">
            Loading products...
          </h2>
        )}

        {error && (
          <p className="text-center text-red-500">
            {error}
          </p>
        )}

        {!loading && !error && (
          <div className="mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 max-w-7xl">
            {products.length > 0 ? (
              products.map((product) => (
                <ProductCard
                 product={product} 
                  key={product._id}
                />
              ))
            ) : (
              <p className="col-span-full text-center text-gray-500">
                No products available.
              </p>
            )}
          </div>
        )}

        <h2 className="text-2xl md:text-3xl font-normal mb-10 pl-23 pt-5">
        Back in stock!
      </h2>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-2">

  {/* LEFT SIDE - BAGS */}
  <div className="w-full">

    <div className="w-250 h-180 overflow-hidden pl-22">
      <img
        src="https://theme-dawn-demo.myshopify.com/cdn/shop/collections/Mlouye_-_Bags_collection.jpg?v=1637109194&width=750"
        alt="Bags Collection"
        className="w-full h-full object-cover hover:cursor-pointer"
      />
    </div>

    <div className="mt-5 pl-22">
      <Link
        to="/shopall"
        className="text-xl md:text-2xl font-normal hover:underline"
      >
        Bags →
      </Link>
    </div>

  </div>

  {/* RIGHT SIDE */}
  <div className="flex flex-col gap-4">

    {/* BAG PRODUCT */}
    <div className="w-full">

      <div className="w-95 h-90 bg-gray-100 overflow-hidden">
        <img
          src="https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-mini-eddy-off-white-1_1c48b857-644c-44b6-825f-b87bc84a9ab6.jpg?v=1642620360&width=360"
          alt="Mini Eddy Bag"
          className="w-full h-full object-contain"
        />
      </div>

      <div className="mt-5">
        <h3 className="text-sm font-normal">Mini Eddy</h3>
        <p className="text-base mt-3">$375.00 CAD</p>
      </div>

    </div>

    {/* SHOES PRODUCT */}
    <div className="w-full">

      <div className="w-95 h-90 bg-gray-100 overflow-hidden">
        <img
          src="https://theme-dawn-demo.myshopify.com/cdn/shop/collections/Mlouye_-_Shoe_collection.jpg?v=1637109743&width=750"
          alt="Shoes Collection"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="mt-5">
        <a
          href="/shopallshoes"
          className="text-xl md:text-2xl font-normal hover:underline"
        >
          Shoes →
        </a>
      </div>

    </div>

  </div>

</div>

  <div className="overflow-hidden relative pt-5 px-21">

      {playVideo ? (
        <iframe
    className="w-full aspect-video"
    src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
    title="YouTube video"
    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
    allowFullScreen
  />
      ) : (
        <div
          className="relative w-full h-full cursor-pointer"
          onClick={() => setPlayVideo(true)}
        >
          <img
            src="https://theme-dawn-demo.myshopify.com/cdn/shop/files/Mlouye_video.png?v=1637108281&width=1500"
            alt="Video thumbnail"
            className="w-full h-full object-cover"
          />

          {/* Play Button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white/80 rounded-full p-5 text-black text-3xl">
              ▶
            </div>
          </div>
        </div>
      )}

    </div>
    {/* BOTTOM VIDEO END */}

      <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-10 md:grid-cols-2 md:gap-8 pt-8">

        {testimonials.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center text-center"
          >
            {/* Logo */}
            <div className="mb-8 flex h-12 items-center justify-center">
              {index === 0 ? (
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#333] text-xl font-bold text-[#333]">
                    29
                  </span>
                  <span className="text-2xl font-bold tracking-wide text-[#333]">
                    REFINERY29
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-2 font-serif text-[#222]">
                  <span className="text-[9px] font-semibold tracking-[3px]">
                    THE
                  </span>
                  <span className="text-4xl tracking-[3px]">
                    CUT
                  </span>
                </div>
              )}
            </div>

            {/* Testimonial */}
            <p className="max-w-[680px] text-[17px] leading-[36px] tracking-[0.4px] text-[#666] md:text-[18px] pr-30 pl-10">
              {item.quote}
            </p>
          </div>
        ))}

      </div>

      <Footer />
      </section>
    </main>
  );
};

export default Home;
