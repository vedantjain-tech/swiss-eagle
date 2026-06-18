import React from 'react'

const Navbar = () => {
  return (
  <nav>
    <div className="navbar-container flex justify-center items-center border-b bg-[#000000] px-4 pl-8 gap-20">
      <ul className="flex py-4 text-gray-700 font-medium text-lg divide-x divide-gray-50">
        <li className="hover:text-[#f1d5a1] px-12 cursor-pointer text-gray-50  overflow-hidden">HOME</li>
        <li className="hover:text-[#f1d5a1] px-12 cursor-pointer text-gray-50 overflow-hidden">SHOP</li>
        <li className="hover:text-[#f1d5a1] px-12 cursor-pointer text-gray-50 overflow-hidden">WATCHES</li>
        <li className="hover:text-[#f1d5a1] px-12 cursor-pointer text-gray-50 overflow-hidden">MODELS</li>
        <li className="hover:text-[#f1d5a1] px-12 cursor-pointer text-gray-50 overflow-hidden">BRANDS</li>
        <li className="hover:text-[#f1d5a1] px-12 cursor-pointer text-gray-50 overflow-hidden">MATERIAL</li>
        <li className="hover:text-[#f1d5a1] px-12 cursor-pointer text-gray-50 overflow-hidden">PAGES</li>
      </ul>
    </div>

  </nav>
  )
}

export default Navbar