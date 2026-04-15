import React from 'react';
import { Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-spice-dark border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-bold text-gradient mb-4">SPICE LUXE</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Bringing the world's most premium and exotic spices directly to your kitchen. Experience the heritage of traditional markets with a modern touch.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="/" className="hover:text-spice-saffron transition-colors">Home</a></li>
              <li><a href="/dashboard" className="hover:text-spice-saffron transition-colors">Products</a></li>
              <li><a href="/tracking" className="hover:text-spice-saffron transition-colors">Track Order</a></li>
              <li><a href="/about" className="hover:text-spice-saffron transition-colors">Our Story</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-6">Customer Service</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="#" className="hover:text-spice-saffron transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-spice-saffron transition-colors">Returns & Refunds</a></li>
              <li><a href="#" className="hover:text-spice-saffron transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-spice-saffron transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-6">Newsletter</h4>
            <p className="text-sm text-gray-400 mb-4">Join our spice community for exclusive recipes and offers.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="bg-white/5 border border-white/10 rounded-l-lg px-4 py-2 text-sm focus:outline-none focus:border-spice-saffron w-full"
              />
              <button className="bg-spice-red px-4 py-2 rounded-r-lg text-sm font-medium hover:bg-red-700 transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-xs text-gray-500 mb-4 md:mb-0">
            © 2024 Spice Luxe Premium. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <span className="text-gray-400 hover:text-spice-saffron cursor-pointer font-bold">IG</span>
            <span className="text-gray-400 hover:text-spice-saffron cursor-pointer font-bold">FB</span>
            <span className="text-gray-400 hover:text-spice-saffron cursor-pointer font-bold">TW</span>
            <Mail size={20} className="text-gray-400 hover:text-spice-saffron cursor-pointer" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
