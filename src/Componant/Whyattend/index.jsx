import React from "react";
import bgImage from "../../Asset/WhyAttend.png"; // gradient background
import img1 from "../../Asset/Image Container.png";
import img2 from "../../Asset/Image Container (1).png";
import img3 from "../../Asset/Image Container (2).png";
import img4 from "../../Asset/Image Container (3).png";

const WhyAttend = () => {
  const cards = [
    {
      title: "Global Faculty",
      desc: "Learn from the pioneers shaping digital dentistry",
      image: img1,
    },
    {
      title: "Digital Innovation",
      desc: "Explore cutting-edge technologies & workflows",
      image: img2,
    },
    {
      title: "High-Value Networking",
      desc: "Connect with leaders, innovators, and decision-makers",
      image: img3,
    },
    {
      title: "Unforgettable Evenings",
      desc: "Gala nights, sports, and cultural immersion by the ocean",
      image: img4,
    },
  ];

  return (
    <section
      className="relative py-20 text-white"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-6 md:px-2 lg:px-5">
        {/* Heading */}
        <div className=" mb-12">
          <h2 className="text-2xl  md:text-[48px] font-normal text-[#FFFFFF]">Why Attend?</h2>
          <p className="mt-4 text-[16px]  md:text-[20px] font-normal text-[#FFFFFF] ">
            Because dentistry’s digital revolution demands more than lectures,
            it demands experiences.
          </p>
          <div className="mt-6 h-px  bg-[#D6D6D6] mx-auto"></div>
        </div>

        {/* Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {cards.map((card, idx) => (
            <div key={idx} className="flex flex-col items-center text-center">
              {/* Top: Text Box */}
              <div  className=" w-full rounded-xl border border-[#D6D6D6] bg-transparent px-2 py-4 flex flex-col ">
                <h3 className="text-[16px]  text-[#FFFFFF] md:text-[22px] font-normal">{card.title}</h3>
                <p className="mt-2 text-[12px] text-[#D6D6D6] md:text-[14px]">{card.desc}</p>
              </div>
              {/* Bottom: Image */}
              <img
                src={card.image}
                alt={card.title}
                className="mt-4 w-full h-56  rounded-xl shadow-lg"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyAttend;
