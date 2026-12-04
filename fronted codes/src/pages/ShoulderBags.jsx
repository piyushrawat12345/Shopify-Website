import React,{useState} from "react";
import Footer from "../components/Footer";
import { useDispatch } from "react-redux";
import { addItem } from "../redux/slices/cartSlice";

const ShoulderBags = () => {

    const products = [
    {
    id: 1,
    name: "Bo Ivy",
    price: 390,
    image : "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-bo-ivy-emerald-1_73c3987e-5ec7-4e72-879a-2ba2e560648f.jpg?v=1637107948&width=1445",
    hoverImage: "img2.webp",
    },
    {
    id: 2,
    name: "Studio Bag",
    price: 465,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883544097146159931&th=1a23b1607d2e433b&view=fimg&fur=ip&permmsgid=msg-f:1883544097146159931&sz=s0-l75-ft&attbid=ANGjdJ8U1UMHvqskika13KGuh19f9TlkDnnTItKa574Dis3JTlfZFguLpNcQJKx1HInTSwdZcH1N61Wpum3-pTiirAK4_RoJHW9SRVZNeMt0UGL2xnaQdxpzkoNX7w0&disp=emb&realattid=ii_1a23b15cb2df3a4d671&zw",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-studio-denim-4_f841accc-a055-4250-a646-fe53c956b3af.jpg?v=1637108123&width=360",
    },
    {
    id: 3,
    name: "Stormi",
    price: 545,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883548688576342805&th=1a23b58d83beeb15&view=fimg&fur=ip&permmsgid=msg-f:1883548688576342805&sz=s0-l75-ft&attbid=ANGjdJ94QuX-NH_8xaV8YQC-MWCQNpxXpePlSjNjfMGalFoU3hPflybfNuVIwxuNdpKHr1lMUL0t0vekSKRoJTgPLO6k8DdGDGlVZiz3o1gLm_e_QDr-jNnaOeL8Vt8&disp=emb&realattid=ii_1a23b5898c9110b55081&zw",
    hoverImage: "img4.webp",
    },
    {
    id : 4,
    name: "Bo Soft Strap",
    price: 365,
    image : "https://dawn-theme-default.myshopify.com/cdn/shop/products/mlouye-bo-soft-strap-brown-1_1500x.jpg?v=1623767166",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-bo-soft-strap-brown-2.jpg?v=1637107682&width=360",
    },
    {
    id: 5,
    name: "Bussiness Bag",
    price: 545,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883549175802194658&th=1a23b5fef4ab6ae2&view=fimg&fur=ip&permmsgid=msg-f:1883549175802194658&sz=s0-l75-ft&attbid=ANGjdJ9y-wJ-KHD_BZHs2bUYoEhHIPWfo16r7qta2S0_Bns7EmZO-ZpP2QovpmDqiP7MLfC25c5pm7AKA943YobXMmLd9xl7L1En9Y-2apnFMnScao6hbctd0NkhNN4&disp=emb&realattid=ii_1a23b5fb0ef115fe20e1&zw",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-business-bag-black_grey-2.jpg?v=1637106913&width=360",
    },
    {
    id: 6,
    name: "Hobo Large",
    price: 615,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883552993776888007&th=1a23b977e5b1e8c7&view=fimg&fur=ip&permmsgid=msg-f:1883552993776888007&sz=s0-l75-ft&attbid=ANGjdJ94_LW4_UOZv1aSyD_C9r-bpXC9J_hoJ8RXcCzi05YsRI4RYB31gBTAVSS-y0avkuZZJFKejzcQNap7tLvol199Yn1P7PF6Envkl7WnT0JFHcWntKbO0ccRhqo&disp=emb&realattid=ii_1a23b973def12f88bab1&zw",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-hobo-m-latte-n2.jpg?v=1637106779&width=360",
    },
    {
    id: 7,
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
        Shoulder Bags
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
            7 products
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

export default ShoulderBags;