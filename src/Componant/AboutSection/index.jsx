import React from "react";
import aboutImg from "../../Asset/ImageContainer.png"; 
import dentistryImg from "../../Asset/dentistry.png"; 
import oral_disease from "../../Asset/oral_disease.png"; 
import groups from "../../Asset/groups.png"; 
import meal_dinner from "../../Asset/meal_dinner.png";

const Badge = ({ children }) => (
  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#2B86F6] text-[#2B86F6]">
    {children}
  </span>
);


const IconWorkshop = () => (
   <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
 
    <image
      href={dentistryImg} 
      x="0"
      y="0"
      height="24"
      width="24"
    />

   
  </svg>
);
const IconMic = () => (
     <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >

    <image
      href={oral_disease} 
      x="0"
      y="0"
      height="24"
      width="24"
    />

   
  </svg>
);
const IconPeople = () => (
     <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    
    <image
      href={groups} 
      x="0"
      y="0"
      height="24"
      width="24"
    />

    
  </svg>
);
const IconParty = () => (
    <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    
    <image
      href={meal_dinner} 
      x="0"
      y="0"
      height="24"
      width="24"
    />

    
  </svg>
);

const AboutSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#F6F9FC]">
     
      <div className="pointer-events-none absolute -top-24 left-1/2 h-[700px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.9),_rgba(246,249,252,0)_70%)]" />
      
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-16 md:grid-cols-2 md:px-12 lg:gap-16">
       
        <div>
          <p className="text-[24px] font-normal text-[#0071BD]">About the Congress</p>

          <h2 className="mt-2 text-[40px] font-normal  text-[#0D0D0D] md:text-[56px]">
            Welcome to the future
             of dentistry
          </h2>

          <p className="mt-4 text-[20px] font-normal  text-[#808080]">
            DIGITIZE 3.0 is not just another congress — it is a global stage where science, innovation, and collaboration converge.
          </p>

          <img
            src={aboutImg}
            alt="Digitize Congress"
            className="mt-8 w-full md:h-[256px] rounded-2xl shadow-[0_8px_24px_rgba(10,31,68,0.12)]"
          />
        </div>

      
        <div>
          <p className="mb-6 text-[20px] font-normal text-[#808080]">
            Here’s what awaits you:
          </p>

          <ul className="space-y-8">
            <li className="flex items-start gap-4">
              <Badge><IconWorkshop /></Badge>
              <div className="w-full">
                <p className="text-[20px] font-normal text-[#0D0D0D]">
                  Hands-on workshops showcasing the latest digital workflows
                </p>
                <div className="mt-2 h-px w-full bg-[#E3E8EF]" />
              </div>
            </li>

            <li className="flex items-start gap-4">
              <Badge><IconMic /></Badge>
              <div className="w-full">
                <p className="text-[20px] font-normal text-[#0D0D0D]">
                  Live cases and keynotes from world-renowned experts
                </p>
                <div className="mt-2 h-px w-full bg-[#E3E8EF]" />
              </div>
            </li>

            <li className="flex items-start gap-4">
              <Badge><IconPeople /></Badge>
              <div className="w-full">
                <p className="text-[20px] font-normal text-[#0D0D0D]">
                  Networking opportunities with 200–300 delegates and trade partners
                </p>
                <div className="mt-2 h-px w-full bg-[#E3E8EF]" />
              </div>
            </li>

            <li className="flex items-start gap-4">
              <Badge><IconParty /></Badge>
              <div className="w-full">
                <p className="text-[20px] font-[400] text-[#0D0D0D]">
                  Cultural evenings, gala dinner, and beachside leisure
                </p>
             
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
