import React from "react";
import heroBg from "../../Asset/Hero.png"; // your 
import Heiler from "../../Asset/Heiler Logo white.png"; // your uploaded image
import White from "../../Asset/White.png"; // your uploaded image

const Hero = () => {
  return (
    <section
      className="relative text-white h-[90vh] flex items-center"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-6 md:px-20">
        <h3 className=" text-[20px] md:text-[40px] font-normal  mb-2 text-[#CBCCCD]">
          Rebooting Dentistry Digitally
        </h3>
        <h1 className="text-[#FFFFFF] text-[30px] md:text-[50px]text-3xl font-[700] md:text-5xl  leading-tight mb-4">
          DIGITIZE 3.0 | International <br></br> Congress on Digital Dentistry
        </h1>
        <p className="mb-4 text-[#FFFFFF] text-[12px] font-normal md:text-[18px]">
          📅 6–8 March 2026 | <br></br> 📍 Taj Bentota Resort & Spa, Sri Lanka
        </p>

        {/* Buttons */}
        <div className="flex gap-4">
          <button className="bg-[#ED4545] px-[16px] w-[167px]  py-[10px] rounded-[8px] text-white  hover:bg-red-600">
            Register Now
          </button>
         <button
  style={{
    width: "216px",
   
    background: "linear-gradient(92.8deg, #A8FEF8 0%, #93D4FF 100%)",
    borderRadius: "8px",
    paddingTop: "10px",
    paddingRight: "16px",
    paddingBottom: "10px",
    paddingLeft: "16px",
    gap: "6px",
    opacity: 1,
    boxShadow: "0px 1px 2px 0px rgba(16, 24, 40, 0.05)",
    border: "none", // Optional if you want no border
    cursor: "pointer", // Optional to add pointer on hover
  }}
  className="text-white font-semibold"
>
  Download Brochure
</button>

        </div>

        {/* Collaboration */}
        <div className="flex gap-2 items-center mt-8 text-sm font-normal text-[20px] md:text-[36px] text-[#FFFFFF]">
        <div>
          <p>In Collaboration with{" "}</p> 
        </div> 
          <div className="h-[30px] w-[2px] bg-white mx-2"></div>
<div className="flex gap-2 ">
   <img className="w-[56px] h-[50px] " src={Heiler}  alt=""/>
         <img className="w-[56px] h-[50px] " src={White}  alt=""/>
</div>
        
        </div>
      </div>
    </section>
  );
};

export default Hero;
