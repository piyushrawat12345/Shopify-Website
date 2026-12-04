import React,{useState} from "react";
import Footer from "../components/Footer";
import { useDispatch } from "react-redux";
import { addItem } from "../redux/slices/cartSlice";

const CrossBodyBags = () => {

    const products = [
    {
    id: 1,
    name: "Small Convertible Flex Bag",
    price: 320,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883544355831123723&th=1a23b19cb8018f0b&view=fimg&fur=ip&permmsgid=msg-f:1883544355831123723&sz=s0-l75-ft&attbid=ANGjdJ-sWrFNTBidDclhKWI9Sz4nZnoOHzkUhZXbXfYBZvbCi6UJ51w6yY3u_tHkbJMz8R36PuMmEI2K78rcj7HSZ-8kE5ioDU8TZirD0snAprh2bIjfRSUmEUDuHtg&disp=emb&realattid=ii_1a23b197f97f567c691&zw",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-small-convertible-flex-bag-cappuccino-n2.jpg?v=1637107143&width=360",
    },
    {
    id: 2,
    name: "Art Deco",
    price: 165,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883549070651515567&th=1a23b5e6793362af&view=fimg&fur=ip&permmsgid=msg-f:1883549070651515567&sz=s0-l75-ft&attbid=ANGjdJ_oRmpJG0jrzgM4cVajWK9rnKSEOlYc9w83xavAoZLNvvniu3kpsaPK3GCTvoHzOqLMKOCvoU0_xqghWUcICsjqcyHg14qi-sCe-jpW_dQFWxUH_GpC_YBjGFw&disp=emb&realattid=ii_1a23b5e2cdf1143b30c1&zw",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-art-deco-cyclamen-3_f8f0e8ce-1365-4963-a4ef-3a4a55944fea.jpg?v=1637106934&width=360",
    },
    {
    id: 3,
    name: "Namoni Bag",
    price: 525,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883548729347804744&th=1a23b59701ea0e48&view=fimg&fur=ip&permmsgid=msg-f:1883548729347804744&sz=s0-l75-ft&attbid=ANGjdJ-b5OQOjkHxSK8fTzbcWDxf9ZlbV5U44WUgYutifR9QhZj1sR2cAKemQe9kwwz6dZrFm5Kw51rUKMEHg0jz5rXZF9btndogpctcQ0zdqzhcfyXa9HX3cRxgML4&disp=emb&realattid=ii_1a23b59331211196c891&zw",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-naomi-milky-1.jpg?v=1637107212&width=360",
    },
    {
    id : 4,
    name: "Hobo Medium",
    price: 420,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883544051918275291&th=1a23b155f56382db&view=fimg&fur=ip&permmsgid=msg-f:1883544051918275291&sz=s0-l75-ft&attbid=ANGjdJ9Kv1TL42O5iBLHqQMI_RqnC4Q0wcvnMhZ7j-R6XvWO7U6qpxVAsgswgV0lyAv-UpwO4WuY4T0DJIyX_WhUr8HiOt_0SAa1nub-W5QT0JSckG7LCGrbhqaHdFA&disp=emb&realattid=ii_1a23b152250e0448511&zw",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-hobo-m-latte-n2.jpg?v=1637106779&width=360",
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
        CrossBody Bags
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
            4 products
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

export default CrossBodyBags;