import React from "react";
import bgImage from "../../Asset/14925741_rm314-adj-04 1.png"; // background
import TableImages from "../../Asset/TableImages.png"; // right side image

const CongressHighlights = () => {
  const highlights = [
    {
      date: "5 March",
      text: "Arrival & optional cultural experiences",
    },
    {
      date: "6 March",
      text: "Hands-on workshops • Waterfront sports • Cocktail reception",
    },
    {
      date: "7 March",
      text: "Grand inauguration • Scientific sessions • Gala dinner with music, traditions, laser show & fireworks",
    },
    {
      date: "8 March",
      text: "Scientific sessions • Networking • Curated tour",
    },
  ];

  return (
    <section
      className="relative py-20"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-6 md:px-16 lg:px-24 grid md:grid-cols-2 gap-12 items-center">
        {/* Left: Timeline */}
        <div>
          <h2 className="text-2xl md:text-[44px] font-normal text-[#0D0D0D] mb-8">
            Congress Highlights
          </h2>

          <div className="relative">
            {/* Vertical Line */}
            {/* <div className="absolute left-[37.5%] z-20 top-[32px] bottom-[32px] w-[2px] bg-[#0071BD]"></div> */}

            {/* <ul className="space-y-8">
              {highlights.map((item, idx) => (
                <li
                  key={idx}
                  style={{border: "1px solid #D9DBE9"}}
                  className="relative flex items-center gap-6 bg-[#F9F9FB] rounded-xl shadow p-4"
                >
                 
                  <div className="flex items-center justify-between gap-3 w-[100%]">
                  <div className=" ">
                      <p className="text-[#0071BD] whitespace-nowrap font-normal text-[32px] ">
                      {item.date}
                    </p>
                  </div>
                  <div className="flex relative justify-center text-center items-center w-8 h-8 rounded-full bg-[#93D4FF]">
                   <p className="absolute  z-40  flex justify-center text-center w-5 h-5 rounded-full bg-[#0071BD] "></p></div>
                   <div className=" w-[50%]">
                     <p className="text-[#000000]">{item.text}</p>
                   </div>
                    
                  </div>

               
                 
                </li>
              ))}
            </ul> */}
      <ul className="relative">
  {/* Vertical Line */}
  <div className="absolute left-[40%] top-[32px] bottom-[32px] z-30 w-[2px] bg-[#0071BD]"></div>

  {highlights.map((item, idx) => (
    <li  style={{border: "1px solid #D9DBE9" , padding:"10px"}} key={idx} className="grid grid-cols-2 bg-[#F9F9FB] gap-6 relative items-center mb-8">
      {/* Left: Date */}
      <p className="text-[#0071BD] font-normal text-[22px] md:text-[32px] pl-1 md:pl-6" >
        {item.date}
      </p>

      {/* Right: Text */}
      <div className="">
        <p className="text-[#000000]">{item.text}</p>
      </div>

      {/* Circle marker */}
      <span className="absolute left-[40%] transform -translate-x-1/2 w-8 h-8 rounded-full bg-[#93D4FF] flex items-center justify-center">
        <span className="w-4 h-4 rounded-full bg-[#0071BD]"></span>
      </span>
    </li>
  ))}
</ul>


          </div>
        </div>

       
        <div>
          <img
            src={TableImages}
            alt="Congress"
            className="rounded-2xl shadow-lg md:w-[433px] md:h-[516px] "
          />
        </div>
      </div>
    </section>
  );
};

export default CongressHighlights;
