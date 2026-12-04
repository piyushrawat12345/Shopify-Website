import React,{useState} from "react";
import Footer from "../components/Footer";
import { useDispatch } from "react-redux";
import { addItem } from "../redux/slices/cartSlice";

const ShopAllShoes = () => {

    const products = [
    {
    id: 1,
    name: "Louise Slide Sandal",
    price: 395,
    image : "https://www.mlouye.com/cdn/shop/products/mlouye-louise-slide-sandal-buttermilk-1.jpg?v=1762201934&width=1600",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-louise-slide-sandal-buttermilk-5_04f1f6dd-4f7c-498b-bce7-2932fa651c00.jpg?v=1637106712&width=360",
    },
    {
    id: 2,
    name: "Pleated Heel Mule",
    price: 495,
    image : "https://fashion.cdesksolutions.com/wp-content/uploads/2023/04/mlouye-pleated-mules-off-white-1_1800x1800_2c06129f-4e73-4ffa-ad8b-39e8d4486d1a-600x600.jpg",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-pleated-heel-mules-denim-5_edbc146e-5629-4f5d-8614-2e0972a09f16.jpg?v=1637106673&width=360",
    },
    {
    id: 3,
    name: "Otti Summer Boot",
    price: 479,
    image : "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-otti-summer-boots-black-1_f824b8a9-da57-4a23-b354-7f0fe7627e4d.jpg?v=1637106692",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-otti-summer-boots-off-white-2_dd30e66c-c808-47dd-8456-73c54fb88be3.jpg?v=1637106692&width=360",
    },
    {
    id : 4,
    name: "Pleated Heel Boot",
    price: 585,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883561532278880979&th=1a23c13bec12bad3&view=fimg&fur=ip&permmsgid=msg-f:1883561532278880979&sz=s0-l75-ft&attbid=ANGjdJ9CKyuO7d95S8mxlVebypVsK-rj3edi_1vu1Tkrpm3Z4xchaFduFl-JQyCxlTl_QX9jezSpKosS6qZA8gZU7z8PUAX6f5Mgh7aYw9lptkujGGjG43HcS-q58cU&disp=emb&realattid=ii_1a23c137bdd1322d22e1&zw",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-pleated-boots-taupe-2_d89764c8-8376-445a-b50a-3bb4fd9f14cf.jpg?v=1637106683&width=360",
    },
    {
    id: 5,
    name: "Otti Combat Boot",
    price: 595,
    image : "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-combat-boots-milky-1_474ca228-6887-4af1-b0e3-dfdc5302517a.jpg?v=1637106701",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-combat-boots-milky-2_e04d7782-1b9f-4f08-867a-303ec35e2c83.jpg?v=1637106701&width=360",
    },
    {
    id: 6,
    name: "Thelma Sandal",
    price: 385,
    image : "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-thelma-sandal-black-1_be0686ea-6ae9-4fff-85a6-2eacbe19ba94.jpg?v=1637106661&width=533",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-thelma-sandal-black-3_0bbe969d-d856-48ed-9655-a142223f65f1.jpg?v=1637106661&width=360",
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
        Shoes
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

export default ShopAllShoes;