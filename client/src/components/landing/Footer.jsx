import React from "react";
import { FaFileCode, FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="dark:bg-slate-900 bg-slate-900  text-gray-300 py-14 ">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Logo & About */}
        <div>
          <div className="flex items-center mb-4 space-x-2">
            <div className="w-9 h-9 bg-[#3E9E8C] rounded-md flex items-center justify-center">
              <FaFileCode className="w-4 h-4 text-white" />
            </div>
            <span className="text-white text-xl font-bold">AI Invoice</span>
          </div>
          <p className="text-sm leading-relaxed text-gray-400">
            Simplify your billing and payments with AI-powered automation.
            Manage clients, track invoices, and get paid faster — all in one place.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-lg">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li><a href="#features" className="hover:text-[#3E9E8C] transition-colors">Features</a></li>
            <li><a href="#testimonials" className="hover:text-[#3E9E8C] transition-colors">Testimonials</a></li>
            <li><a href="#faqs" className="hover:text-[#3E9E8C] transition-colors">FAQs</a></li>
            <li><Link to="/contact" className="hover:text-[#3E9E8C] transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-lg">Resources</h3>
          <ul className="space-y-2 text-gray-400">
            <li><Link to="/privacy" className="hover:text-[#3E9E8C] transition-colors">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-[#3E9E8C] transition-colors">Terms of Service</Link></li>
            <li><Link to="/support" className="hover:text-[#3E9E8C] transition-colors">Support</Link></li>
            <li><Link to="/blog" className="hover:text-[#3E9E8C] transition-colors">Blog</Link></li>
          </ul>
        </div>

        {/* Social & Newsletter */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-lg">Follow Us</h3>
          <div className="flex space-x-4 mb-6">
            <a href="#" className="p-2 rounded-full bg-slate-800 hover:bg-[#3E9E8C] transition-all">
              <FaFacebookF />
            </a>
            <a href="#" className="p-2 rounded-full bg-slate-800 hover:bg-[#3E9E8C] transition-all">
              <FaTwitter />
            </a>
            <a href="#" className="p-2 rounded-full bg-slate-800 hover:bg-[#3E9E8C] transition-all">
              <FaLinkedinIn />
            </a>
            <a href="#" className="p-2 rounded-full bg-slate-800 hover:bg-[#3E9E8C] transition-all">
              <FaInstagram />
            </a>
          </div>

          <p className="text-gray-400 text-sm">
            Subscribe to get the latest product updates and news.
          </p>
          <form className="mt-3 flex items-center">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 rounded-l-md text-sm bg-white focus:outline-none text-gray-900"
            />
            <button className="bg-[#3E9E8C] text-white px-4 py-2 rounded-r-md hover:bg-[#327f6f] transition-colors text-sm font-medium">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="border-t border-slate-800 mt-12 pt-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} <span className="text-[#3E9E8C] font-medium">AI Invoice</span>. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
