import React,{useState} from "react";
import Footer from "../components/Footer";
//import Footer from "../components/Footer";
import { useDispatch } from "react-redux";
import { addItem } from "../redux/slices/cartSlice";

const ShopAll = () => {

  const products = [
  {
    id: 1,
    name: "Small Naomi",
    price: 485,
    image: "https://dawn-theme-default.myshopify.com/cdn/shop/products/mlouye-small-naomi-gummy-n1_750x.jpg?v=1623768994",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-small-naomi-gummy-2.jpg?v=1637107770&width=360",
    
  },
  {
    id: 2,
    name: "Bo Ivy",
    price: 390,
    image : "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-bo-ivy-emerald-1_73c3987e-5ec7-4e72-879a-2ba2e560648f.jpg?v=1637107948&width=1445",
    hoverImage: "img2.webp",
  },
  {
    id: 3,
    name: "Stormi",
    price: 545,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883548688576342805&th=1a23b58d83beeb15&view=fimg&fur=ip&permmsgid=msg-f:1883548688576342805&sz=s0-l75-ft&attbid=ANGjdJ94QuX-NH_8xaV8YQC-MWCQNpxXpePlSjNjfMGalFoU3hPflybfNuVIwxuNdpKHr1lMUL0t0vekSKRoJTgPLO6k8DdGDGlVZiz3o1gLm_e_QDr-jNnaOeL8Vt8&disp=emb&realattid=ii_1a23b5898c9110b55081&zw",
    hoverImage: "img4.webp",
  },
  {
    id: 4,
    name: "Puff Large",
    price: 520,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883543933338809249&th=1a23b13a598073a1&view=fimg&fur=ip&permmsgid=msg-f:1883543933338809249&sz=s0-l75-ft&attbid=ANGjdJ_7l6bNlfBzn5ZVS2_1pCXOE6e3TacnJ7krez94nBDOENqp2F-wJBHq5W5jHLJYokbW2jevu2lgwAYjGgj8VNkcyKOrez1fJ0_deU5cXzbiMCe_wjUL6MvZNns&disp=emb&realattid=ii_1a23b1365c7df630d01&zw",
    hoverImage: "img5.webp",
  },
  {
    id: 5,
    name: "Helix",
    price: 470,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883544538188234349&th=1a23b1c72d563e6d&view=fimg&fur=ip&permmsgid=msg-f:1883544538188234349&sz=s0-l75-ft&attbid=ANGjdJ8ptiBcorbGCuFIIRPADCIdWxYRsZS2j1HpkZr_llwYhB1KTdiRpPHtm95QT5T7sAILBhCnHcvIUdcI9OKxLzkO8WilP43mIDU5FrR5dWR_ZLpN8ejwZ1fJiGo&disp=emb&realattid=ii_1a23b1c302ef72ab6b1&zw",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-helix-multicolor-4_1800x1800_fccc27b4-a30a-49ee-b1b8-81aafe12034a.jpg?v=1637107119&width=360",
  },
  {
    id: 6,
    name: "Mini Namoni Bag",
    price: 299,
    image : "https://pa-demo.ordersify.com/cdn/shop/products/mlouye-mini-naomi-bag-harvest-1.jpg?v=1684983006",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-mini-naomi-bag-harvest-2.jpg?v=1637107230&width=360",
  },
  {
    id: 7,
    name: "Lantern Bag Pleated",
    price: 460,
    image : "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-lantern-bag-pleated-mint-nn1.jpg?v=1637106944",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-lantern-bag-pleated-mint-nn2.jpg?v=1637106944&width=360",
  },
  {
    id: 8,
    name: "Bo Soft Strap",
    price: 365,
    image : "https://dawn-theme-default.myshopify.com/cdn/shop/products/mlouye-bo-soft-strap-brown-1_1500x.jpg?v=1623767166",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-bo-soft-strap-brown-2.jpg?v=1637107682&width=360",
  },
  {
    id: 9,
    name: "Studio Bag",
    price: 465,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883544097146159931&th=1a23b1607d2e433b&view=fimg&fur=ip&permmsgid=msg-f:1883544097146159931&sz=s0-l75-ft&attbid=ANGjdJ8U1UMHvqskika13KGuh19f9TlkDnnTItKa574Dis3JTlfZFguLpNcQJKx1HInTSwdZcH1N61Wpum3-pTiirAK4_RoJHW9SRVZNeMt0UGL2xnaQdxpzkoNX7w0&disp=emb&realattid=ii_1a23b15cb2df3a4d671&zw",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-studio-denim-4_f841accc-a055-4250-a646-fe53c956b3af.jpg?v=1637108123&width=360",
  },
  {
    id: 10,
    name: "Hobo Medium",
    price: 420,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883544051918275291&th=1a23b155f56382db&view=fimg&fur=ip&permmsgid=msg-f:1883544051918275291&sz=s0-l75-ft&attbid=ANGjdJ9Kv1TL42O5iBLHqQMI_RqnC4Q0wcvnMhZ7j-R6XvWO7U6qpxVAsgswgV0lyAv-UpwO4WuY4T0DJIyX_WhUr8HiOt_0SAa1nub-W5QT0JSckG7LCGrbhqaHdFA&disp=emb&realattid=ii_1a23b152250e0448511&zw",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-hobo-m-latte-n2.jpg?v=1637106779&width=360",
  },
  {
    id: 11,
    name: "Mini Woven Bag",
    price: 245,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883544317829694625&th=1a23b193def1c4a1&view=fimg&fur=ip&permmsgid=msg-f:1883544317829694625&sz=s0-l75-ft&attbid=ANGjdJ_2hslbVC3mR9JqVjZWCckd3j3mZa_ZjLAthsV2VDa5OHcjAc2C65qo7d0JEio-0x02h5pKoHVLGtCP7pmBtxhwPJ4Ikij69s6dGk0bh7bylefl1DOSjl9uJr0&disp=emb&realattid=ii_1a23b1901f0f4864e81&zw",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/wl2.jpg?v=1637107610&width=360",
  },
  {
    id: 12,
    name: "Small Convertible Flex Bag",
    price: 320,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883544355831123723&th=1a23b19cb8018f0b&view=fimg&fur=ip&permmsgid=msg-f:1883544355831123723&sz=s0-l75-ft&attbid=ANGjdJ-sWrFNTBidDclhKWI9Sz4nZnoOHzkUhZXbXfYBZvbCi6UJ51w6yY3u_tHkbJMz8R36PuMmEI2K78rcj7HSZ-8kE5ioDU8TZirD0snAprh2bIjfRSUmEUDuHtg&disp=emb&realattid=ii_1a23b197f97f567c691&zw",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-small-convertible-flex-bag-cappuccino-n2.jpg?v=1637107143&width=360",
  },
  {
    id: 13,
    name: "Puff",
    price: 465,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883544470972990412&th=1a23b1b786ff03cc&view=fimg&fur=ip&permmsgid=msg-f:1883544470972990412&sz=s0-l75-ft&attbid=ANGjdJ_qOhr9ar595F1Uvtzi20Cks73QNjbReCmiuPzpXU7ky3eXcKBCEE4qkCFFotATBRDwaNpB_sHmnoCaoGHBfY6SNTERCeijww4x_GvQfPO0ZLVJCWIuiLgFf0g&disp=emb&realattid=ii_1a23b1b3accf6493ea1&zw",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-puff-olive-leaf-2_7425d608-c707-4ce2-b11f-70e997e98c1e.jpg?v=1637108187&width=360",
  },
  {
    id: 14,
    name: "Mini Sera Tote",
    price: 365,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883544841819503067&th=1a23b20ddf2bb9db&view=fimg&fur=ip&permmsgid=msg-f:1883544841819503067&sz=s0-l75-ft&attbid=ANGjdJ-d4HTp4evwR_RF1MIeEbTT8KpvfEc6NX7kruvjZXW7tJaabXGEYYpaCbf9ykiTJHZbXiOZ3ek6kfLGn2kU9iibQGx9oUe-m9RX0qHS88El-dKH4wyn0tNOXc0&disp=emb&realattid=ii_1a23b20a211f80c2ec1&zw",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-mini-sera-tote-butter-2a_09d34e99-0fc3-4398-a3e4-1685287d1ff1.jpg?v=1637108000&width=360",
  },
  {
    id: 15,
    name: "Mini Eddy",
    price: 375,
    image : "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-mini-eddy-off-white-1_1c48b857-644c-44b6-825f-b87bc84a9ab6.jpg?v=1642620360",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-mini-eddy-cappuccino-1_1b6844b8-aef5-4e42-9e64-91e61d7bd272.jpg?v=1642620360&width=360",
  },
  {
    id: 16,
    name: "Naomi Mini Wallet",
    price: 187,
    image : "https://dawn-theme-default.myshopify.com/cdn/shop/products/mlouye-naomi-mini-wallet-denim-1_0126fb79-9629-48bf-a1c1-b6229f5aaa91_750x.jpg?v=1623768820",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-brick-oil-yellow-2.jpg?v=1637107420&width=360",
  },
  {
    id: 17,
    name: "Brick",
    price: 385,
    image: "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883548091290464116&th=1a23b50272bbaf74&view=fimg&fur=ip&permmsgid=msg-f:1883548091290464116&sz=s0-l75-ft&attbid=ANGjdJ_Hde8rpT-6agVrcP2wjzBhT_MBL8B2jGqu7Mi-XuYMcCZV3kEg9-UeBFIQEqJQP1bm9wrcOoYCoFiqN-Z12a-IxonrNL96qZ_U3HxvDHHaY39uvs89ConIzAQ&disp=emb&realattid=ii_1a23b4fea3e10ef26061&zw",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-brick-oil-yellow-2.jpg?v=1637107420&width=360", 
  },
  {
    id : 18,
    name: "Sera Tote",
    price: 545,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883544841819503067&th=1a23b20ddf2bb9db&view=fimg&fur=ip&permmsgid=msg-f:1883544841819503067&sz=s0-l75-ft&attbid=ANGjdJ-d4HTp4evwR_RF1MIeEbTT8KpvfEc6NX7kruvjZXW7tJaabXGEYYpaCbf9ykiTJHZbXiOZ3ek6kfLGn2kU9iibQGx9oUe-m9RX0qHS88El-dKH4wyn0tNOXc0&disp=emb&realattid=ii_1a23b20a211f80c2ec1&zw",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-mini-sera-tote-butter-2a_09d34e99-0fc3-4398-a3e4-1685287d1ff1.jpg?v=1637108000&width=360",
  },
  {
    id: 19,
    name: "Namoni Bag",
    price: 525,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883548729347804744&th=1a23b59701ea0e48&view=fimg&fur=ip&permmsgid=msg-f:1883548729347804744&sz=s0-l75-ft&attbid=ANGjdJ-b5OQOjkHxSK8fTzbcWDxf9ZlbV5U44WUgYutifR9QhZj1sR2cAKemQe9kwwz6dZrFm5Kw51rUKMEHg0jz5rXZF9btndogpctcQ0zdqzhcfyXa9HX3cRxgML4&disp=emb&realattid=ii_1a23b59331211196c891&zw",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-naomi-milky-1.jpg?v=1637107212&width=360",
  },
  {
    id: 20,
    name: "Lanteen Bag",
    price: 415,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883548817406739886&th=1a23b5ab82a2c5ae&view=fimg&fur=ip&permmsgid=msg-f:1883548817406739886&sz=s0-l75-ft&attbid=ANGjdJ-SmO1hsQOpx4a6qbS-Td0WOkmcUWJ6EMUhShe5wftZ6_janTotqjHk8NUvkOv4tEjboycce9N1qHhwUNf0wGC_gt-8bU4Y1ZJ-XkrcgH6lNBvgTow2VhtceRw&disp=emb&realattid=ii_1a23b5a7c271127840a1&zw",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-lantern-bag-earth-2.jpg?v=1637107175&width=360",
  },
  {
    id: 21,
    name: "Namoni AirPods Case",
    price: 119,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883549041682695860&th=1a23b5dfba8646b4&view=fimg&fur=ip&permmsgid=msg-f:1883549041682695860&sz=s0-l75-ft&attbid=ANGjdJ-p0g0JBgnTro7y1xD8o-NcC58Cd6JQhpF7eoTx3q37H5c2yOndhIf-qktlr5TWS102RewC6aI6MTLON_O5HJ-kQeGzlqG0kuP5hpJg0uPdxaAbuuoJK9WR1I4&disp=emb&realattid=ii_1a23b5db84f11359b8b1&zw",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-naomi-airpods-case-black-gray-3.jpg?v=1637107048&width=360",
  },
  {
    id: 22,
    name: "Wave Wallet",
    price: 215,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883549136234707539&th=1a23b5f5be437a53&view=fimg&fur=ip&permmsgid=msg-f:1883549136234707539&sz=s0-l75-ft&attbid=ANGjdJ-abcd_NGFS1nC4-5Vxe_VbJBnRM47zN5buV9BlwiFP4OU0EGrvDhkMYQbrbh2sZMT9urCWmml7fyMBq_OJrb6rBjexx3jFq_ffABa3wTOKtwOnXJztGm-5Qqc&disp=emb&realattid=ii_1a23b5f10331151ca8d1&zw",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-wave-wallet-earth-2.jpg?v=1637107007&width=360",
  },
  {
    id: 23,
    name: "Art Deco",
    price: 165,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883549070651515567&th=1a23b5e6793362af&view=fimg&fur=ip&permmsgid=msg-f:1883549070651515567&sz=s0-l75-ft&attbid=ANGjdJ_oRmpJG0jrzgM4cVajWK9rnKSEOlYc9w83xavAoZLNvvniu3kpsaPK3GCTvoHzOqLMKOCvoU0_xqghWUcICsjqcyHg14qi-sCe-jpW_dQFWxUH_GpC_YBjGFw&disp=emb&realattid=ii_1a23b5e2cdf1143b30c1&zw",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-art-deco-cyclamen-3_f8f0e8ce-1365-4963-a4ef-3a4a55944fea.jpg?v=1637106934&width=360",
  },
  {
    id: 24,
    name: "Bussiness Bag",
    price: 545,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883549175802194658&th=1a23b5fef4ab6ae2&view=fimg&fur=ip&permmsgid=msg-f:1883549175802194658&sz=s0-l75-ft&attbid=ANGjdJ9y-wJ-KHD_BZHs2bUYoEhHIPWfo16r7qta2S0_Bns7EmZO-ZpP2QovpmDqiP7MLfC25c5pm7AKA943YobXMmLd9xl7L1En9Y-2apnFMnScao6hbctd0NkhNN4&disp=emb&realattid=ii_1a23b5fb0ef115fe20e1&zw",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-business-bag-black_grey-2.jpg?v=1637106913&width=360",
  },
  {
    id: 25,
    name: "Hobo Small",
    price: 195,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883549539267998087&th=1a23b65394eb7187&view=fimg&fur=ip&permmsgid=msg-f:1883549539267998087&sz=s0-l75-ft&attbid=ANGjdJ87F2ugj699hs3cSSDKD6z7JCEp_pNBD89UHICAppYVJeAn8QvkjEW--Z09DujZoxNYDs-ZORC0RzWC6AABjyvE9OJZ24O34pUNKG_OipehtSruhQdQ2qJme7A&disp=emb&realattid=ii_1a23b64f8ba12a3fea51&zw",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-hobo-xs-latte-n2.jpg?v=1637106727&width=360",
  },
  {
    id: 26,
    name: "Hobo Large",
    price: 615,
    image : "https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883552993776888007&th=1a23b977e5b1e8c7&view=fimg&fur=ip&permmsgid=msg-f:1883552993776888007&sz=s0-l75-ft&attbid=ANGjdJ94_LW4_UOZv1aSyD_C9r-bpXC9J_hoJ8RXcCzi05YsRI4RYB31gBTAVSS-y0avkuZZJFKejzcQNap7tLvol199Yn1P7PF6Envkl7WnT0JFHcWntKbO0ccRhqo&disp=emb&realattid=ii_1a23b973def12f88bab1&zw",
    hoverImage: "https://theme-dawn-demo.myshopify.com/cdn/shop/products/mlouye-hobo-m-latte-n2.jpg?v=1637106779&width=360",
  },
];

const [currentPage, setCurrentPage] = useState(1);

const dispatch = useDispatch();

const productsPerPage = 16;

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
        Bags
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
            <option>Featured</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
          </select>

          <span className="text-sm text-gray-500">
            26 products
          </span>

        </div>
      </div>

      {/* Product Grid */}
      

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


    {/* Pagination */}
<div className="flex justify-center items-center gap-6 py-16 text-sm">

  {/* Previous Button */}
  <button
    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
    disabled={currentPage === 1}
    className="text-xl disabled:opacity-30 hover:text-gray-500"
  >
    ‹
  </button>

  {/* Page Numbers */}
  {Array.from({ length: totalPages }, (_, index) => (
    <button
      key={index + 1}
      onClick={() => setCurrentPage(index + 1)}
      className={`pb-1 ${
        currentPage === index + 1
          ? "text-black border-b border-black"
          : "text-gray-500 hover:text-black"
      }`}
    >
      {index + 1}
    </button>
  ))}

  {/* Next Button */}
  <button
    onClick={() =>
      setCurrentPage((prev) => Math.min(prev + 1, totalPages))
    }
    disabled={currentPage === totalPages}
    className="text-xl disabled:opacity-30 hover:text-gray-500"
  >
    ›
  </button>

</div>

  <Footer />
    </div>
    )
}

export default ShopAll;