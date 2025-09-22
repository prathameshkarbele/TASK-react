import React from "react";
import venueImg from "../../Asset/image 1.png";
import legacy1 from "../../Asset/Main Image.png"; 
import legacy2 from "../../Asset/Secondary Image (1).png"; 
import legacy3 from "../../Asset/Secondary Image.png"; 
import person from "../../Asset/1.png.png"; 
import Frame_3 from "../../Asset/Frame3.png"; 
import checkiconBlue from "../../Asset/checkiconBlue.png"
import Mumbaifraame from "../../Asset/mumbaiframe.png"
import delhifraame from "../../Asset/newdelhiframe.png"
import srilankaFrame from "../../Asset/srilankaframe.png"
import vector from "../../Asset/Vector.png"

const VenueSection = () => {
  return (
    <div className="bg-gray-50 py-10 px-6 md:px-16">
    
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl md:text-5xl font-normal text-[#000000]">Venue & Stay</h2>
          <a
            href="#"
            className="text-[#0071BD]  font-[400]  block mt-1 mb-4 text-[25px]"
          >
            Taj Bentota Resort & Spa, Sri Lanka
          </a>
          <p className=" text-[20px] font-normal mb-4 text-[#808080]">All packages include:</p>
          <ul className="space-y-2 text-gray-700">
            <li className="flex text-[#0D0D0D] items-center gap-2">
              <img src={checkiconBlue} alt="" className="w-[20px] h-[20px]"/> <p className="text-[#0D0D0D] text-[16px] font-normal">Access to workshops & scientific sessions</p> 
            </li>
            <li className="flex items-center gap-2">
              <img src={checkiconBlue} alt="" className="w-[20px] h-[20px]"/> <p className="text-[#0D0D0D] text-[16px] font-normal"> Gala dinner & meals</p>
            </li>
            <li className="flex items-center gap-2">
              <img src={checkiconBlue} alt="" className="w-[20px] h-[20px]"/> <p className="text-[#0D0D0D] text-[16px] font-normal">Cultural and leisure activities</p> 
            </li>
          </ul>
        </div>
        <img
          src={venueImg}
          alt="Venue"
          className="rounded-xl md:w-[564px] md:h-[382px]"
        />
      </div>

  
      <div className="grid md:grid-cols-2 gap-10  mt-16 md:px-10">
        <div className="grid grid-cols gap-2">
          <img src={legacy1} alt="Legacy 1" className="rounded-lg md:w-[480px] md:h-[280px]" />
          <div className="flex flex-wrap gap-5">
            <img src={legacy2} alt="Legacy 2 " className="rounded-lg md:w-[192px] md:h-[278px]" />
          <img src={legacy3} alt="Legacy 3" className="rounded-lg md:w-[256px] md:h-[278px]" />
          </div>
          
        </div>
        <div>
          <h2 className="md:text-[48px] text-[30px] font-normal text-[#0D0D0D]">Our Legacy</h2>
          <p className="text-[#808080] text-[20px] font-[400] mt-1 mb-4">
            Since 2018, DIGITIZE has defined the digital dentistry movement:
          </p>
          <div className="space-y-3">
            <div className="bg-white p-4 rounded-lg shadow-sm flex  items-center">
            <img src={Mumbaifraame} alt="" className="w-[60px] h-[60px] inline-block mr-2"/>
            <div>
               <p className=" text-[24px] text-[#0D0D0D] font-normal">
                DIGITIZE 1.0 <span className="text-[#0D0D0D] text-[18px] font-normal">(Mumbai, 2023)</span>
              </p>
              <p className="text-sm text-gray-500">Breakthrough debut</p>
            </div>
             
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm flex  items-center">
            <img src={delhifraame} alt="" className="w-[60px] h-[60px] inline-block mr-2"/>
            <div>
               <p className=" text-[24px] text-[#0D0D0D] font-normal">
                DIGITIZE 2.0 <span className="text-[#0D0D0D] text-[18px] font-normal">(Mumbai, 2023)</span>
              </p>
              <p className="text-sm text-gray-500">Record-breaking participation</p>
            </div>
             
            </div>
          
            <div className="bg-white p-4 rounded-lg shadow-sm flex  items-center">
            <img src={srilankaFrame} alt="" className="w-[60px] h-[60px] inline-block mr-2"/>
            <div>
               <p className=" text-[24px] text-[#0D0D0D] font-normal">
               DIGITIZE 3.0  <span className="text-[#0D0D0D] text-[18px] font-normal">(Sri Lanka, 2026)</span>
              </p>
              <p className="text-sm text-gray-500">Elevated in collaboration with CAD Sri Lanka & Heller Pharmaceuticals</p>
            </div>
             
            </div>
          </div>
        </div>
      </div>

      
      <div className="relative mt-20 text-white rounded-xl overflow-hidden bg-cover bg-center"
   style={{
          backgroundImage: `url(${Frame_3})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}>
        <div className="grid md:grid-cols-2 items-center">
          <div className="p-10">
            <h2 className="text-3xl md:text-[45px] font-[400] text-[#FFFFFF]">Be Part of the Movement</h2>
            <p className="mt-3 text-gray-100">
              🚀 The next wave of dentistry starts here.. <br />
             🌍 Seats are limited — secure yours today.
            </p>
            <div className="mt-6 flex gap-4">
            
              <button
  style={{
    width: "216px",
   
    background: "linear-gradient(92.8deg, #A8FEF8 0%, #93D4FF 90%)",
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
   Register Now <img src={vector} alt="" className="w-[12px] h-[12px] inline-block ml-2"/>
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
  Download Brochure <img src={vector} alt="" className="w-[12px] h-[12px] inline-block ml-2"/>
</button>
            </div>
          </div>
          <div className="flex justify-center relative">
            <img src={person} alt="Dentist" className="h-72 object-contain" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default VenueSection;
