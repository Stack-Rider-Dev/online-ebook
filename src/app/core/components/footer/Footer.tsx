import Image from "next/image";
import Logo from "../../common/Logo";
import SocialComponent from "../../common/SocialComponent";

const Footer = () => (
  <footer className="flex flex-col bg-cover px-8 bg-gray-600 bg-opacity-30">
    <div className="py-4 bg-opacity-95 lg:px-20">
      <div className="flex flex-col py-6">
        <div className="flex flex-col lg:flex-row justify-between mb-10">
          {/* Column 1 */}
          <div className="flex flex-col items-start lg:w-[27%]">
            <Logo />
            <p className="text-gray-800 text-[14px] mt-2">
              Ebooks is a leading provider of cybersecurity resources, helping you secure your digital assets with ease. We simplify your cybersecurity needs, eliminate unnecessary costs, and connect you with certified experts. Discover the ideal solution for your business and learning needs.
            </p>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col">
            <h2 className="text-black text-[18px] font-bold mb-5">Company</h2>
            <a href="/contact" className="text-black mb-4 text-opacity-70 text-sm">Contact Us</a>
            <a href="/about" className="text-black mb-4 text-opacity-70 text-sm">About Us</a>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col">
            <h2 className="text-black text-[18px] font-bold mb-5">Work with us</h2>
            <a href="" className="text-black mb-4 text-opacity-70 text-sm">Become an Instructor</a>
          </div>

          {/* Column 4 */}
          <div className="flex flex-col">
            <h2 className="text-black text-[18px] font-bold mb-5">For Businesses</h2>
            <a href="/corporate-training" className="text-black mb-4 text-opacity-70 text-sm">Corporate Training</a>
            <a href="" className="text-black mb-4 text-opacity-70 text-sm">Tutorials</a>
          </div>

          {/* Column 5 */}
          <div className="flex flex-col">
            <h2 className="text-black text-[18px] font-bold mb-5">Legal</h2>
            <a href="" className="text-black mb-4 text-opacity-70 text-sm">Terms & Conditions</a>
            <a href="" className="text-black mb-4 text-opacity-70 text-sm">Legal & Privacy</a>
          </div>

          {/* Column 6 */}
          <div className="flex flex-col items-start lg:w-1/6">
            <h2 className="text-black text-[18px] font-bold mb-5">Follow Us</h2>
            <SocialComponent />
          </div>
        </div>
        {/* Social Icons */}
        <p className="flex items-center justify-center text-black text-[16px] text-opacity-50 font-medium pt-4 border-t-2 border-dashed border-gray-400">
          © Copyright 2024 Ebooks. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
