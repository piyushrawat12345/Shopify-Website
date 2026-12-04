
import React from "react";
import { useDispatch } from "react-redux";
import { addItem } from "../redux/slices/cartSlice";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    const cartProduct = {
      id: product._id || product.id,
      name: product.name,
      price: Number(product.price),
      image: product.image,
    };

    if (!cartProduct.id) {
      console.error("Product ID missing:", product);
      return;
    }

    dispatch(addItem(cartProduct));

    console.log("Product added to cart:", cartProduct);
  };

  return (
    <div className="group">

      {/* Product Image */}
      <div className="overflow-hidden bg-[#eee9e0]">

        <img
          src={product?.image}
          alt={product?.name}
          className="w-full h-[320px] object-cover group-hover:scale-105 transition duration-500"
        />

      </div>

      {/* Product Details */}
      <div className="flex justify-between items-center mt-4">

        <div>
          <h3 className="font-medium text-base">
            {product.name}
          </h3>

          <p className="text-gray-600 mt-2 text-sm">
            ₹{Number(product.price).toLocaleString("en-IN")}
          </p>
        </div>

        <button
          onClick={handleAddToCart}
          className="text-xs border border-black px-3 py-2 hover:bg-black hover:text-white transition duration-300"
        >
          ADD TO CART
        </button>

      </div>

    </div>
  );
};

export default ProductCard;
