import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative w-full">

      <img
        src="https://mail.google.com/mail/u/0/?ui=2&ik=eec221f368&attid=0.1&permmsgid=msg-f:1883495960985034436&th=1a238598ea655ec4&view=fimg&fur=ip&permmsgid=msg-f:1883495960985034436&sz=s0-l75-ft&attbid=ANGjdJ8HyKPC4PQCMpo-19hwQeSozjDvVVxIdt_IiugfZgtUyWwxe-a3LqRoaWx7DI4y6VK2sLOqgyRWrceB7XqHc6kTpHLKty-cs2o4TAQgPBTOGKVBFwWkUSAn8v8&disp=emb&realattid=ii_1a23859382e8a52c6161&zw"
        alt="Luxora fashion collection"
        className="w-full h-[500px] md:h-[650px] object-cover"
      />

      <div className="absolute inset-0 flex flex-col justify-end items-start px-8 md:px-20 pb-16 md:pb-20 text-white">

        <h1 className="w-full md:text-5xl font-serif- leading-tight pb-4 pl-90">
          Industrial design meets fashion.
        </h1>

        <p className="tracking-[4px] text-sm pl-150">
          Atypical leather goods
        </p>

        <Link
          to="/shopall"
          className="bg-white text-black px-9 py-4 mt-4 text-sm tracking-wider hover:bg-black hover:text-white transition ml-160"
        >
          SHOP NOW
        </Link>

      </div>

    </section>
  );
};

export default Hero;
