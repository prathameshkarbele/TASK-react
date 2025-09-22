import React from "react";
import CallSymbol from "../../Asset/CallSymbol.png"
import meassgeSymbol from "../../Asset/MeassgeSymbol.png"
import png1 from "../../Asset/png 1.png"
import MailSymbol from "../../Asset/MailSymbol.png"

const Navbar = () => {
  return (
    <nav className="flex  md:fixed z-50 w-full justify-between items-center px-6 py-2 md:py-4 bg-[#01182E] ">
      {/* Left - Contact */}
      <div className="flex items-center gap-2 text-sm">
      <div className="relative">
        <img src={CallSymbol} className="w-[20px] h-[20px] md:w-[32px] md:h-[36px]" alt="location icon"/>
        <img src={meassgeSymbol} className="w-[12px] h-[12px] md:w-4 md:h-4 absolute top-[-5px] left-4" alt="location icon"/>
      </div>
      <div>
         <p className="material-icons font-[700] text-[14px] md:text-[19.84px]  text-[#FFFFFF]">Call Now</p>
        <p className="text-[#FFFFFF] font-[400] text-[10px] md:text-[15px]">+91 99200 61434</p>
      </div>
       
      </div>

      {/* Center - Logo */}
      <div className="text-lg font-bold tracking-wide">
         <img src={png1} className="h-[40px] md:w-[181px] md:h-[50px] " alt="location icon"/>
      </div>

      {/* Right - Email */}
      <div className="flex items-center gap-2 text-sm">
           <div className="relative">
        <img src={MailSymbol} className="w-[20px] h-[20px] md:w-[30px] md:h-[30px]" alt="location icon"/>
        <img src={meassgeSymbol} className="w-[12px] h-[12px] md:w-4 md:h-4 absolute top-[-16px] left-5" alt="location icon"/>
      </div>
      <div>
         <p className="material-icons font-[700] text-[14px] md:text-[17px]  text-[#FFFFFF]">Mail Now</p>
        <p className="text-[#FFFFFF] font-[400] text-[8px] md:text-[15px]">digitaldentalforum@gmail.com</p>
      </div>
        
      </div>
    </nav>
  );
};

export default Navbar;
