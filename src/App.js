import React from "react";

import "./App.css";
import Navbar from "./Componant/Navbar";
import Hero from "./Componant/hero";
import VideoSection from "./Componant/VideoSection";
import AboutSection from "./Componant/AboutSection";
import WhyAttend from "./Componant/Whyattend";
import CongressHighlights from "./Componant/Congresshilight/CongressHighlights";
import WhoWillYouMeet from "./Componant/WhoWillYouMeet";
import VenueLegacyCTA from "./Componant/VenueLegacy";
import VenueSection from "./Componant/VenueLegacy";
import Footer from "./Componant/Footer";

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <VideoSection />
      <AboutSection />
      <WhyAttend />
      <CongressHighlights />
      <WhoWillYouMeet />
      <VenueSection />
      <Footer />
    </div>
  );
}

export default App;
