
import React , {useState} from "react";
import Footer from "./Footer";

const LookBook = () => {
    const products = [
  {
    id: 1,
    name: "Studio Bag",
    price: 465,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883544097146159931&th=1a23b1607d2e433b&view=fimg&fur=ip&permmsgid=msg-f:1883544097146159931&sz=s0-l75-ft&attbid=ANGjdJ8U1UMHvqskika13KGuh19f9TlkDnnTItKa574Dis3JTlfZFguLpNcQJKx1HInTSwdZcH1N61Wpum3-pTiirAK4_RoJHW9SRVZNeMt0UGL2xnaQdxpzkoNX7w0&disp=emb&realattid=ii_1a23b15cb2df3a4d671&zw",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-studio-denim-4_f841accc-a055-4250-a646-fe53c956b3af.jpg?v=1637108123&width=360",    
  },
  {
    id: 2,
    name: "Bussiness Bag",
    price: 545,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883549175802194658&th=1a23b5fef4ab6ae2&view=fimg&fur=ip&permmsgid=msg-f:1883549175802194658&sz=s0-l75-ft&attbid=ANGjdJ9y-wJ-KHD_BZHs2bUYoEhHIPWfo16r7qta2S0_Bns7EmZO-ZpP2QovpmDqiP7MLfC25c5pm7AKA943YobXMmLd9xl7L1En9Y-2apnFMnScao6hbctd0NkhNN4&disp=emb&realattid=ii_1a23b5fb0ef115fe20e1&zw",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-business-bag-black_grey-2.jpg?v=1637106913&width=360",
  },
  {
    id: 3,
    name: "Lantern Bag Pleated",
    price: 460,
    image : "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-lantern-bag-pleated-mint-nn1.jpg?v=1637106944",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-lantern-bag-pleated-mint-nn2.jpg?v=1637106944&width=360",
  },
  {
    id: 4,
    name: "Helix",
    price: 470,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883544538188234349&th=1a23b1c72d563e6d&view=fimg&fur=ip&permmsgid=msg-f:1883544538188234349&sz=s0-l75-ft&attbid=ANGjdJ8ptiBcorbGCuFIIRPADCIdWxYRsZS2j1HpkZr_llwYhB1KTdiRpPHtm95QT5T7sAILBhCnHcvIUdcI9OKxLzkO8WilP43mIDU5FrR5dWR_ZLpN8ejwZ1fJiGo&disp=emb&realattid=ii_1a23b1c302ef72ab6b1&zw",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-helix-multicolor-4_1800x1800_fccc27b4-a30a-49ee-b1b8-81aafe12034a.jpg?v=1637107119&width=360",
  },
  {
    id: 5,
    name: "Sera Tote",
    price: 545,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883544841819503067&th=1a23b20ddf2bb9db&view=fimg&fur=ip&permmsgid=msg-f:1883544841819503067&sz=s0-l75-ft&attbid=ANGjdJ-d4HTp4evwR_RF1MIeEbTT8KpvfEc6NX7kruvjZXW7tJaabXGEYYpaCbf9ykiTJHZbXiOZ3ek6kfLGn2kU9iibQGx9oUe-m9RX0qHS88El-dKH4wyn0tNOXc0&disp=emb&realattid=ii_1a23b20a211f80c2ec1&zw",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-mini-sera-tote-butter-2a_09d34e99-0fc3-4398-a3e4-1685287d1ff1.jpg?v=1637108000&width=360",
  },
  {
    id: 6,
    name: "Brick",
    price: 385,
    image: "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883548091290464116&th=1a23b50272bbaf74&view=fimg&fur=ip&permmsgid=msg-f:1883548091290464116&sz=s0-l75-ft&attbid=ANGjdJ_Hde8rpT-6agVrcP2wjzBhT_MBL8B2jGqu7Mi-XuYMcCZV3kEg9-UeBFIQEqJQP1bm9wrcOoYCoFiqN-Z12a-IxonrNL96qZ_U3HxvDHHaY39uvs89ConIzAQ&disp=emb&realattid=ii_1a23b4fea3e10ef26061&zw",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-brick-oil-yellow-2.jpg?v=1637107420&width=360",
  },
  {
    id: 7,
    name: "Stormi",
    price: 545,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883548688576342805&th=1a23b58d83beeb15&view=fimg&fur=ip&permmsgid=msg-f:1883548688576342805&sz=s0-l75-ft&attbid=ANGjdJ94QuX-NH_8xaV8YQC-MWCQNpxXpePlSjNjfMGalFoU3hPflybfNuVIwxuNdpKHr1lMUL0t0vekSKRoJTgPLO6k8DdGDGlVZiz3o1gLm_e_QDr-jNnaOeL8Vt8&disp=emb&realattid=ii_1a23b5898c9110b55081&zw",
    hoverImage: "img4.webp",
  },
  {
    id: 8,
    name: "Mini Eddy",
    price: 375,
    image : "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-mini-eddy-off-white-1_1c48b857-644c-44b6-825f-b87bc84a9ab6.jpg?v=1642620360",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-mini-eddy-cappuccino-1_1b6844b8-aef5-4e42-9e64-91e61d7bd272.jpg?v=1642620360&width=360",
  },
  ];

  const [currentPage, setCurrentPage] = useState(1);

const productsPerPage = 8;

const indexOfLastProduct = currentPage * productsPerPage;
const indexOfFirstProduct = indexOfLastProduct - productsPerPage;

const currentProducts = products.slice(
  indexOfFirstProduct,
  indexOfLastProduct
);

const totalPages = Math.ceil(products.length / productsPerPage);

const [playVideo1, setPlayVideo1] = useState(false);
const [playVideo2, setPlayVideo2] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  
  const videoId1 = "skAPVNoC8aE";
  const videoId2 = "PbEXxU6aW6o";
  return (
    <div className="w-full min-h-screen bg-white text-[#171717]">

      
      {/* Lookbook Section */}
      <section className="px-[4.2%] py-[45px]">

        <h1 className="text-4xl font-normal tracking-wide mb-[40px] pl-10">
          Summer inspiration
        </h1>

        {/* Image Grid */}
        
<div className="flex gap-2 px-4">

  {/* First Image */}
  <div className="w-210 h-180 overflow-hidden pl-7">
    <img
      src="https://theme-dawn-demo.myshopify.com/cdn/shop/files/beige_1100x_d4e0c67c-45cd-4f0f-903f-74d6dd8467fd.jpg?v=1642000987&width=1000"
      alt="Summer fashion bag"
      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
    />
  </div>

  {/* Second Image */}
  <div className="w-100 h-180 overflow-hidden">
    <img
      src="https://theme-dawn-demo.myshopify.com/cdn/shop/files/mlouye-helix-sand-banner-mobile-l1_720x_3ecd24b4-b415-4297-a717-dbc969b84f50.jpg?v=1642000987&width=500"
      alt="Summer fashion collection"
      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
    />
  </div>

</div>

    <div className="flex gap-2 px-4 pt-4">

  {/* LEFT IMAGE */}
  <div className="w-100 h-180 overflow-hidden pl-7">
    <img
      src="https://theme-dawn-demo.myshopify.com/cdn/shop/files/67708907_901020666948593_6980208638084257089_n_990x_b7a9dd6a-6429-4c75-a26a-5c7a43504f5c.jpg?v=1642000987&width=500"
      alt="Summer fashion collection"
      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
    />
  </div>

  {/* RIGHT VIDEO */}
  <div
    className="md:col-span-2 relative overflow-hidden bg-pink-200 cursor-pointer"
    onClick={() => setPlayVideo1(true)}
  >
    {playVideo1 ? (
      <iframe
  className="w-210 h-180"
  src="https://www.youtube.com/embed/skAPVNoC8aE?autoplay=1"
  title="Mlouye Small Helix"
  allow="autoplay; encrypted-media; picture-in-picture"
  allowFullScreen
></iframe>
    ) : (
      <div className="relative group">
        <img
          src="https://theme-dawn-demo.myshopify.com/cdn/shop/files/Helix-multicolor_1100x_b39ddcef-cbba-43dc-9899-b21201b0d7a9.jpg?v=1642000987&width=990"
          alt="Mlouye Small Helix"
          className="w-210 h-180 object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Play Icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-white/80 rounded-full p-6 text-black text-4xl group-hover:scale-110 transition">
            ▶
          </div>
        </div>
      </div>
    )}
  </div>

</div>

       <div className="grid grid-cols-1 md:grid-cols-3 gap-2 h-auto md:h-[600px]">

  {/* LEFT BIG IMAGE */}
  <div className="md:col-span-2 h-[400px] md:h-full overflow-hidden">
    <img
      src="https://theme-dawn-demo.myshopify.com/cdn/shop/files/fence_990x_0b9bb165-c606-4ade-916d-11d2ad41ab46.jpg?v=1642000987&width=1000"
      alt="Large fashion campaign"
      className="w-full h-full object-cover pl-10 pt-5"
    />
  </div>

  {/* RIGHT SIDE */}
  <div className="grid grid-rows-2 gap-2 h-[600px] md:h-full">

    {/* TOP SMALL IMAGE */}
    <div className="overflow-hidden pr-30 pt-5">
      <img
        src="https://theme-dawn-demo.myshopify.com/cdn/shop/files/17265992_273568689752120_565474247435091968_n_990x_2d589feb-4427-4ba3-84ed-8091a3501cd1.jpg?v=1642000987&width=500"
        alt="Fashion handbag"
        className="w-full h-full object-cover"
      />
    </div>

    {/* BOTTOM SMALL VIDEO */}
    <div className="overflow-hidden relative pr-30 pt-5">

      {playVideo2 ? (
        <iframe
          className="w-full h-full"
          src={`https://www.youtube.com/embed/${videoId2}?autoplay=1`}
          title="YouTube video"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        ></iframe>
      ) : (
        <div
          className="relative w-full h-full cursor-pointer"
          onClick={() => setPlayVideo2(true)}
        >
          <img
            src="https://theme-dawn-demo.myshopify.com/cdn/shop/files/15803153_1119335364831494_1136873067247566848_n_990x_8a61e648-8aa6-464e-9347-e6a30633405d.jpg?v=1642000987&width=990"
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

  </div>
  {/* RIGHT SIDE END */}

</div>
{/* MAIN GRID END */}

      <div className="flex gap-2 px-4">

        <div className="w-105 h-220 overflow-hidden pt-55 pl-7">
    <img
      src="https://theme-dawn-demo.myshopify.com/cdn/shop/files/23667958_1995292917378769_1214838960031793152_n_720x_50555b44-b16a-485f-a92f-b9beb0dd9971.jpg?v=1642000988&width=500"
      alt="Summer fashion collection"
      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
    />
  </div>

  <div className="w-210 h-220 overflow-hidden pt-55">
    <img
      src="https://theme-dawn-demo.myshopify.com/cdn/shop/files/sera-tote-new-de-ban2_1100x_6a3da929-e585-4607-b4a3-4af6e3e1a68b.jpg?v=1642001275&width=1000"
      alt="Summer fashion bag"
      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
    />
  </div>

  </div>

  <div className="flex gap-2 px-4">

    <div className="w-210 h-220 overflow-hidden pt-5 pl-7">
    <img
      src="https://theme-dawn-demo.myshopify.com/cdn/shop/files/pink-cropped_1500x_262de62e-3c12-4e92-a5b6-8035d622e2b2.jpg?v=1642000987&width=1000"
      alt="Summer fashion bag"
      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
    />
  </div>

    <div className="w-105 h-220 overflow-hidden pt-5">
    <img
      src="https://theme-dawn-demo.myshopify.com/cdn/shop/files/59621535_133816347799668_5448715094877713107_n_990x_32ac2a95-335f-44ef-bc38-70003a892ad6.jpg?v=1642000987&width=500"
      alt="Summer fashion collection"
      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
    />
  </div>

  </div>
  
  <h1 className="text-2xl md:text-2xl font-normal text-gray-900 mb-10 pl-10 pt-5">
        Featured
      </h1>

  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-5 px-10">

  {currentProducts.map((product) => (
    <div
      key={product.id}
      className="group cursor-pointer"
    >

      {/* Product Image */}
      <div className="w-full aspect-[3/4] overflow-hidden bg-gray-100 relative">

        {/* First Image */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover
          transition-opacity duration-500
          group-hover:opacity-0"
        />

        {/* Hover Image */}
        <img
          src={product.hoverImage}
          alt={product.name}
          className="w-full h-full object-cover absolute inset-0
          transition-opacity duration-500 opacity-0
          group-hover:opacity-100"
        />

      </div>

      {/* Product Details */}
      <div className="pt-4">

        <h3 className="text-sm md:text-base font-medium text-gray-900">
          {product.name}
        </h3>

        <p className="text-sm text-gray-600 mt-2">
          ${product.price.toFixed(2)} CAD
        </p>

      </div>

    </div>
  ))}

   </div>

   <Footer />
      </section>

    </div>
  );
};

export default LookBook;


