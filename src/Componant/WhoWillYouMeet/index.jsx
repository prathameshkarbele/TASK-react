import React from "react";
import bgImage from "../../Asset/Container.png"; 
import img1 from "../../Asset/Image Frame.png";   
import img2 from "../../Asset/Image Frame (1).png"; 
import checkiconcircle from "../../Asset/checkiconcircle.png";

const WhoWillYouMeet = () => {
  const points = [
    "Visionary dental practitioners & specialists",
    "Students and young professionals eager to grow",
    "Innovators, technologists & global manufacturers",
    "Trade partners and industry leaders shaping tomorrow",
  ];

  return (
    <section
      className="relative py-10 text-white"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-6 md:px-16 lg:px-24 grid md:grid-cols-2 gap-12 items-center">
      
        <div>
          <h2 className="text-3xl md:text-5xl text-[#FFFFFF] font-normal mb-8">
            Who Will You Meet?
          </h2>
          <ul className="space-y-4">
            {points.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <div className="mt-1 =">
                  <img src={checkiconcircle} alt="checkmark" className="w-5 h-5" />
                </div>
                <p className="text-[18px] font-[500] text-[#FFFFFF]">{item}</p>
              </li>
            ))}
          </ul>
        </div>

       
        <div className="flex gap-4">
          <img
            src={img1}
            alt="Who Will You Meet main"
            className="rounded-xl shadow-lg md:w-[462px] md:h-[360px] "
          />
          <img
            src={img2}
            alt="Who Will You Meet side"
            className="rounded-xl shadow-lg md:w-[100px] md:h-[360px] "
          />
        </div>
      </div>
    </section>
  );
};

export default WhoWillYouMeet;
