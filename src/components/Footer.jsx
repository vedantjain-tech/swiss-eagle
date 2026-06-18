import React from "react";

export default function RolexFooter() {
  return (
    <footer className="bg-black text-neutral-300 pt-20 pb-10 px-6 md:px-16 border-t border-neutral-800">
      
      {/* Top Branding Section */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 border-b border-neutral-800 pb-16">
        
        {/* Brand Identity */}
        <div>
          <h2 className="text-3xl font-semibold text-white tracking-widest mb-6">ROLEX</h2>
          <p className="text-sm leading-relaxed text-neutral-400">
            A crown for every achievement. Rolex stands as a symbol of precision,
            innovation, and timeless elegance. Crafted in Switzerland, every
            timepiece represents unmatched excellence and enduring luxury.
          </p>
        </div>

        {/* Collections */}
        <div>
          <h3 className="text-white text-lg mb-6 tracking-wide">Collections</h3>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-white transition">Submariner</li>
            <li className="hover:text-white transition">Day-Date</li>
            <li className="hover:text-white transition">Datejust</li>
            <li className="hover:text-white transition">GMT-Master II</li>
            <li className="hover:text-white transition">Cosmograph Daytona</li>
            <li className="hover:text-white transition">Explorer</li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-white text-lg mb-6 tracking-wide">Company</h3>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-white transition">About Rolex</li>
            <li className="hover:text-white transition">Sustainability</li>
            <li className="hover:text-white transition">Careers</li>
            <li className="hover:text-white transition">Newsroom</li>
            <li className="hover:text-white transition">Investors</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-white text-lg mb-6 tracking-wide">Stay Connected</h3>
          <p className="text-sm text-neutral-400 mb-4">
            Subscribe to receive exclusive updates, limited editions, and
            invitations to private events.
          </p>
          <div className="flex border border-neutral-700 rounded overflow-hidden">
            <input
              type="email"
              placeholder="Your email address"
              className="bg-transparent px-4 py-2 text-sm w-full outline-none"
            />
            <button className="bg-white text-black px-5 text-sm font-medium hover:bg-neutral-200 transition">
              Join
            </button>
          </div>
        </div>
      </div>

      {/* Middle Luxury Statement */}
      <div className="max-w-7xl mx-auto py-14 text-center border-b border-neutral-800">
        <p className="text-lg md:text-xl text-neutral-300 leading-relaxed max-w-3xl mx-auto">
          "Swiss Eagle watches are crafted from the finest materials, assembled with
          meticulous precision, and designed to stand the test of time. Every
          detail reflects the pursuit of perfection."
        </p>
      </div>

      {/* Bottom Links */}
      <div className="max-w-7xl mx-auto pt-10 grid md:grid-cols-3 gap-10 text-sm">
        
        {/* Legal */}
        <div className="space-y-3">
          <h4 className="text-white">Legal</h4>
          <ul className="space-y-2 text-neutral-400">
            <li className="hover:text-white">Privacy Policy</li>
            <li className="hover:text-white">Terms & Conditions</li>
            <li className="hover:text-white">Cookie Policy</li>
          </ul>
        </div>

        {/* Services */}
        <div className="space-y-3">
          <h4 className="text-white">Services</h4>
          <ul className="space-y-2 text-neutral-400">
            <li className="hover:text-white">Find a Retailer</li>
            <li className="hover:text-white">Servicing</li>
            <li className="hover:text-white">Warranty</li>
            <li className="hover:text-white">User Guide</li>
          </ul>
        </div>

        {/* Social */}
        <div className="space-y-3">
          <h4 className="text-white">Follow Us</h4>
          <div className="flex space-x-5 text-neutral-400">
            <span className="hover:text-white cursor-pointer">Instagram</span>
            <span className="hover:text-white cursor-pointer">YouTube</span>
            <span className="hover:text-white cursor-pointer">Facebook</span>
            <span className="hover:text-white cursor-pointer">LinkedIn</span>
          </div>
        </div>
      </div>

      {/* Final Bar */}
      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-neutral-800 text-xs text-neutral-500 flex flex-col md:flex-row justify-between items-center">
        <p>© {new Date().getFullYear()} Swiss Eagle SA. All rights reserved.</p>
        <p className="mt-3 md:mt-0">Crafted with precision in Switzerland</p>
      </div>

    </footer>
  );
}
