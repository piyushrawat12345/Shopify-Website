import React,{useState} from "react";
import Footer from "../components/Footer";
import { useDispatch } from "react-redux";
import { addItem } from "../redux/slices/cartSlice";

const MiniBags = () => {

    const products = [
    {
    id: 1,
    name: "Namoni AirPods Case",
    price: 119,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883549041682695860&th=1a23b5dfba8646b4&view=fimg&fur=ip&permmsgid=msg-f:1883549041682695860&sz=s0-l75-ft&attbid=ANGjdJ-p0g0JBgnTro7y1xD8o-NcC58Cd6JQhpF7eoTx3q37H5c2yOndhIf-qktlr5TWS102RewC6aI6MTLON_O5HJ-kQeGzlqG0kuP5hpJg0uPdxaAbuuoJK9WR1I4&disp=emb&realattid=ii_1a23b5db84f11359b8b1&zw",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-naomi-airpods-case-black-gray-3.jpg?v=1637107048&width=360",
    },
    {
    id: 2,
    name: "Mini Eddy",
    price: 375,
    image : "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-mini-eddy-off-white-1_1c48b857-644c-44b6-825f-b87bc84a9ab6.jpg?v=1642620360",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-mini-eddy-cappuccino-1_1b6844b8-aef5-4e42-9e64-91e61d7bd272.jpg?v=1642620360&width=360",
    },
    {
    id: 3,
    name: "Mini Woven Bag",
    price: 245,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883544317829694625&th=1a23b193def1c4a1&view=fimg&fur=ip&permmsgid=msg-f:1883544317829694625&sz=s0-l75-ft&attbid=ANGjdJ_2hslbVC3mR9JqVjZWCckd3j3mZa_ZjLAthsV2VDa5OHcjAc2C65qo7d0JEio-0x02h5pKoHVLGtCP7pmBtxhwPJ4Ikij69s6dGk0bh7bylefl1DOSjl9uJr0&disp=emb&realattid=ii_1a23b1901f0f4864e81&zw",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/wl2.jpg?v=1637107610&width=360",
    },
    {
    id : 4,
    name: "Mini Namoni Bag",
    price: 299,
    image : "https://pa-demo.ordersify.com/cdn/shop/products/mlouye-mini-naomi-bag-harvest-1.jpg?v=1684983006",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-mini-naomi-bag-harvest-2.jpg?v=1637107230&width=360",
    },
    {
    id: 5,
    name: "Wave Wallet",
    price: 215,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883549136234707539&th=1a23b5f5be437a53&view=fimg&fur=ip&permmsgid=msg-f:1883549136234707539&sz=s0-l75-ft&attbid=ANGjdJ-abcd_NGFS1nC4-5Vxe_VbJBnRM47zN5buV9BlwiFP4OU0EGrvDhkMYQbrbh2sZMT9urCWmml7fyMBq_OJrb6rBjexx3jFq_ffABa3wTOKtwOnXJztGm-5Qqc&disp=emb&realattid=ii_1a23b5f10331151ca8d1&zw",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-wave-wallet-earth-2.jpg?v=1637107007&width=360",
    },
    {
    id: 6,
    name: "Naomi Mini Wallet",
    price: 187,
    image : "https://dawn-theme-default.myshopify.com/cdn/shop/products/mlouye-naomi-mini-wallet-denim-1_0126fb79-9629-48bf-a1c1-b6229f5aaa91_750x.jpg?v=1623768820",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-brick-oil-yellow-2.jpg?v=1637107420&width=360",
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
        Mini Bags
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
            6 products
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

export default MiniBags;