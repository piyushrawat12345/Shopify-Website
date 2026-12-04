
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  addItem,
  decreaseQuantity,
  removeItem,
  clearCart,
} from "../redux/slices/cartSlice";

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { items } = useSelector((state) => state.cart);

  const totalPrice = items.reduce(
  (sum, item) =>
    sum + Number(item.price || 0) * Number(item.quantity || 0),
  0
);

  const totalQuantity = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  // Empty Cart UI
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center pt-16 px-4">

        <h1 className="text-[44px] font-normal text-[#171717] text-center mb-10">
          Your cart is empty
        </h1>

        <button
          onClick={() => navigate("/shopall")}
          className="bg-black text-white px-10 py-4 text-[17px] tracking-wide hover:bg-gray-800 transition duration-300"
        >
          Continue shopping
        </button>

        <div className="mt-[72px] text-center">
          <h2 className="text-[27px] font-normal text-[#171717] mb-4">
            Have an account?
          </h2>

          <p className="text-[18px] text-gray-600">
            <button
              onClick={() => navigate("/login")}
              className="text-[#171717] underline underline-offset-4 hover:text-gray-500"
            >
              Log in
            </button>{" "}
            to check out faster.
          </p>
        </div>

      </div>
    );
  }

  // Cart With Products UI
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">

      {/* Cart Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-normal text-gray-900">
          Your Cart
        </h1>

        <button
          onClick={() => dispatch(clearCart())}
          className="text-sm text-red-600 hover:underline"
        >
          Clear Cart
        </button>
      </div>

      {/* Cart Products */}
      <div className="space-y-5">

        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b pb-5"
          >

            {/* Product Details */}
            <div className="flex items-center gap-4 w-full">

              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-cover rounded"
              />

              <div>
                <p className="font-medium text-gray-900">
                  {item.name}
                </p>

                <p className="text-sm text-gray-500 mt-1">
                  &#8377; {item.price.toFixed(2)} each
                </p>
              </div>

            </div>

            {/* Quantity and Price */}
            <div className="flex items-center gap-3 flex-wrap">

              <button
                onClick={() =>
                  dispatch(decreaseQuantity({ id: item.id }))
                }
                className="w-8 h-8 border flex items-center justify-center hover:bg-gray-100"
              >
                -
              </button>

              <span className="min-w-5 text-center">
                {item.quantity}
              </span>

              <button
                onClick={() =>
                  dispatch(addItem({ ...item, quantity: 1 }))
                }
                className="w-8 h-8 border flex items-center justify-center hover:bg-gray-100"
              >
                +
              </button>

              <p className="w-24 text-right font-medium">
                &#8377;{(item.price * item.quantity).toFixed(2)}
              </p>

              <button
                onClick={() =>
                  dispatch(removeItem({ id: item.id }))
                }
                className="text-red-500 hover:underline text-sm"
              >
                Remove
              </button>

            </div>

          </div>
        ))}

      </div>

      {/* Cart Total */}
      <div className="mt-8 flex items-center justify-between">
        <p className="text-gray-600">
          {totalQuantity} items
        </p>

        <p className="text-xl font-semibold">
          Total: &#8377;{totalPrice.toFixed(2)}
        </p>
      </div>

      {/* Checkout */}
      <button
        onClick={() => navigate("/payment")}
        className="mt-8 w-full bg-black text-white py-4 text-[17px] tracking-wide hover:bg-gray-800 transition duration-300"
      >
        Checkout
      </button>

    </div>
  );
};

export default Cart;