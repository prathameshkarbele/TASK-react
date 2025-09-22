import React from "react";
import videoBg from "../../Asset/videoFrame.png"; // replace with your image path

const VideoSection = () => {
  return (
    <section
      className="relative h-[80vh] flex items-center justify-center text-white"
      style={{
        backgroundImage: `url(${videoBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      {/* <div className="absolute inset-0 bg-black/40"></div> */}
<p className=" absolute bottom-0 mb-5 align-bottom font-normal text-[#FFFFFF] text-[40px] md:text-[70px]">Video</p>
    
    </section>
  );
};

export default VideoSection;
