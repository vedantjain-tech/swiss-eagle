import React from "react";
import TimeSection from "./TimeSection";

const Hero = () => {
  return (
    <div className="bg-black text-white">

      {/* Import Font */}
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&display=swap"
        rel="stylesheet"
      />
      {/* HERO MAIN BANNER */}
      <div
        className="min-h-screen flex items-center px-6 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://rolex-1.myshopify.com/cdn/shop/files/slider1.jpg?v=1613506269&width=1780')`,
        }}
      >
        <div className="container mx-auto max-w-7xl">
          <div className="space-y-6">
            <h1
              className="text-xl md:text-3xl      font-bold leading-tight"
              style={{
                fontFamily: "Jost, sans-serif",
                letterSpacing: "1px",
                color: "#D2BE98",
              }}
            >
              THE WATCH EVERYONE
              <br />
               DESIRE
            </h1>
            <p className="text-[#b9a38f] max-w-md text-sm ">
        Pretium nibh ipsum consequat nisl vel. Convallis convallis tellus id 
        <br />
        erica ipsum dicar.
            </p>
            <button className="border border-[#D2BE98] text-[#D2BE98] px-10 py-3  tracking-widest hover:bg-[#D2BE98] hover:text-black transition duration-300">
              SHOP NOW
            </button>
          </div>
        </div>
      </div>
      
    </div>
  );
};
export default Hero;
