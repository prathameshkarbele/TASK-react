import React from "react";
import facebook from "../../Asset/facebook.png"
import twitter from "../../Asset/twitter.png"
import instagram from "../../Asset/instagram.png"
import lndeed from "../../Asset/lndeed.png"
import png1 from "../../Asset/png 1.png"
import A1Logics from "../../Asset/A1Logics.png.png"
const Footer = () => {
  return (
    <footer className="bg-[#051C48] text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 px-6">
        {/* Logo + Social */}
        <div>
          <h2 className="text-[40px]  font-[700]">
            Digital  <br></br><span >Dental <span className="text-[#93D4FF]">Forum</span></span>
          </h2>
          <img  className="mt-3" src={png1} />
          <p className="text-sm mt-2">by Digident Training and Conference LLP</p>
          <div className="flex gap-4 mt-4 h-[40px] h-[40px] text-xl">
            <a href="#" className="hover:text-blue-400">
              <img src={facebook} alt="" />
            </a>
            <a href="#" className="hover:text-blue-400">
              <img src={twitter} alt="" />
            </a>
            <a href="#" className="hover:text-blue-400">
              <img src={instagram} alt="" />
            </a>
            <a href="#" className="hover:text-blue-400">
               <img src={lndeed} alt="" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-[24px] font-semibold mb-3 text-[#93D4FF]">Quick Links</h3>
          <ul className="space-y-2 text-gray-300">
            <li>
              <a href="#" className="hover:text-blue-400">
                About us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-400">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-400">
                Terms & Conditions
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Us */}
        <div>
          <h3 className="text-[24px]  font-semibold mb-3 text-[#93D4FF]">Contact Us</h3>
          <p className="text-sm">
            ROOM NO. 1, 'B' BLOCK, CUSROW BAUG, SHAHID BHAGAT SINGH ROAD,
            COLABA, MUMBAI, 400001
          </p>
          <p className="mt-2">📞 +91 99200 61434</p>
          <p className="mt-2">✉ digitaldentalforum@gmail.com</p>
        </div>

        {/* Technical Partner */}
        <div>
          <h3 className="text-[24px] md:[177px] md:w-[150px]  font-semibold mb-3 text-[#93D4FF]">Technical Partner</h3>
          <img
            src={A1Logics}
            alt="A1 Logics"
            className="bg-white p-2 rounded-md mb-2"
          />
          <p>A1 Logics</p>
          <p>📞 0824 - 4252005 / 0824 - 353080</p>
          <p>🕘 09.00 AM - 06.00 PM</p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-700 text-center text-gray-400 mt-8 pt-4 text-sm">
        © 2025 Digital Dental Forum, All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
