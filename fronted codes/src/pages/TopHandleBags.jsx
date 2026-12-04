import React,{useState} from "react";
import Footer from "../components/Footer";
import { useDispatch } from "react-redux";
import { addItem } from "../redux/slices/cartSlice";

const TopHandleBags = () => {

    const products = [
    {
    id: 1,
    name: "Helix",
    price: 470,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883544538188234349&th=1a23b1c72d563e6d&view=fimg&fur=ip&permmsgid=msg-f:1883544538188234349&sz=s0-l75-ft&attbid=ANGjdJ8ptiBcorbGCuFIIRPADCIdWxYRsZS2j1HpkZr_llwYhB1KTdiRpPHtm95QT5T7sAILBhCnHcvIUdcI9OKxLzkO8WilP43mIDU5FrR5dWR_ZLpN8ejwZ1fJiGo&disp=emb&realattid=ii_1a23b1c302ef72ab6b1&zw",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-helix-multicolor-4_1800x1800_fccc27b4-a30a-49ee-b1b8-81aafe12034a.jpg?v=1637107119&width=360",
    },
    {
    id: 2,
    name: "Small Naomi",
    price: 485,
    image: "https://dawn-theme-default.myshopify.com/cdn/shop/products/mlouye-small-naomi-gummy-n1_750x.jpg?v=1623768994",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-small-naomi-gummy-2.jpg?v=1637107770&width=360",
    },
    {
    id: 3,
    name: "Brick",
    price: 385,
    image: "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883548091290464116&th=1a23b50272bbaf74&view=fimg&fur=ip&permmsgid=msg-f:1883548091290464116&sz=s0-l75-ft&attbid=ANGjdJ_Hde8rpT-6agVrcP2wjzBhT_MBL8B2jGqu7Mi-XuYMcCZV3kEg9-UeBFIQEqJQP1bm9wrcOoYCoFiqN-Z12a-IxonrNL96qZ_U3HxvDHHaY39uvs89ConIzAQ&disp=emb&realattid=ii_1a23b4fea3e10ef26061&zw",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-brick-oil-yellow-2.jpg?v=1637107420&width=360",
    },
    {
    id : 4,
    name: "Lanteen Bag",
    price: 415,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883548817406739886&th=1a23b5ab82a2c5ae&view=fimg&fur=ip&permmsgid=msg-f:1883548817406739886&sz=s0-l75-ft&attbid=ANGjdJ-SmO1hsQOpx4a6qbS-Td0WOkmcUWJ6EMUhShe5wftZ6_janTotqjHk8NUvkOv4tEjboycce9N1qHhwUNf0wGC_gt-8bU4Y1ZJ-XkrcgH6lNBvgTow2VhtceRw&disp=emb&realattid=ii_1a23b5a7c271127840a1&zw",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-lantern-bag-earth-2.jpg?v=1637107175&width=360",
    },
    {
    id: 5,
    name: "Lantern Bag Pleated",
    price: 460,
    image : "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-lantern-bag-pleated-mint-nn1.jpg?v=1637106944",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-lantern-bag-pleated-mint-nn2.jpg?v=1637106944&width=360",
    },
    ]

    const [currentPage, setCurrentPage] = useState(1);
    
    const dispatch = useDispatch();
    
    const productsPerPage = 8;
    
    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
    
    const currentProducts = products.slice(
      indexOfFirstProduct,
      indexOfLastProduct
    );
    
    const totalPages = Math.ceil(products.length / productsPerPage);
    
    // ADD TO CART FUNCTION
    const handleAddToCart = (product) => {
      const cartProduct = {
        id: product.id,
        name: product.name,
        price: Number(product.price),
        image: product.image,
        quantity: 1,
      };
    
      dispatch(addItem(cartProduct));
    
      console.log("Added to cart:", cartProduct);
    };

    return (
        <div className="w-full min-h-screen bg-white px-5 md:px-10 lg:px-16 py-10">

      {/* Page Title */}
      <h1 className="text-4xl md:text-5xl font-normal text-gray-900 mb-10 pl-10">
        Top Handle Bags
      </h1>

      {/* Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center 
      justify-between gap-5 border-b border-gray-200 pb-5 mb-8 px-10">

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-4">

          <span className="text-sm font-medium text-gray-800">
            Filter:
          </span>

          <select className="bg-white text-sm text-gray-700 border-none outline-none cursor-pointer">
            <option>Availability</option>
            <option>In stock</option>
            <option>Out of stock</option>
          </select>

          <select className="bg-white text-sm text-gray-700 border-none outline-none cursor-pointer">
            <option>Price</option>
            <option>Low to High</option>
            <option>High to Low</option>
          </select>

          <select className="bg-white text-sm text-gray-700 border-none outline-none cursor-pointer">
            <option>Color</option>
            <option>Black</option>
            <option>Brown</option>
            <option>Green</option>
          </select>

        </div>

        {/* Sorting */}
        <div className="flex flex-wrap items-center gap-4">

          <span className="text-sm text-gray-800">
            Sort by:
          </span>

          <select className="bg-white text-sm text-gray-700 border-none outline-none cursor-pointer">
            <option>Best Selling</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
          </select>

          <span className="text-sm text-gray-500">
            5 products
          </span>

        </div>
      </div>

      {/* Product Grid */}
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-5 px-10">

  {currentProducts.map((product) => (
    <div
      key={product.id}
      className="group cursor-pointer"
    >

      {/* Product Image */}
      <div className="w-full aspect-[3/4] overflow-hidden bg-gray-100 relative">

        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
        />

        <img
          src={product.hoverImage}
          alt={product.name}
          className="w-full h-full object-cover absolute inset-0 transition-opacity duration-500 opacity-0 group-hover:opacity-100"
        />

      </div>

      {/* Product Details */}
      <div className="pt-4 flex justify-between items-center">

        <div>
          <h3 className="text-sm md:text-base font-medium text-gray-900">
            {product.name}
          </h3>

          <p className="text-sm text-gray-600 mt-2">
            ${product.price.toFixed(2)} CAD
          </p>
        </div>

        {/* Add To Cart Button */}
        <button
          onClick={() => handleAddToCart(product)}
          className="border border-black px-3 py-2 text-xs hover:bg-black hover:text-white transition duration-300"
        >
          ADD
        </button>

      </div>

    </div>
  ))}

</div>
  <Footer />
</div>
    );
};

export default TopHandleBags;