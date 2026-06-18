import { IoSearchSharp } from "react-icons/io5";
import { FiUsers } from "react-icons/fi";
import { PiShoppingCartThin } from "react-icons/pi";


const Header = () => {
  return (




    // Header section with logo 
    <header className="header-container flex justify-between items-center border-b border-gray-300  px-4 pl-8">
      <div className="logo">
        <img src="https://rolex-1.myshopify.com/cdn/shop/files/logo_1.png?v=1621484659&width=250" alt="Logo" />
      </div>



      {/* favicon logo starts */}

      <div className="flex divide-x divide-gray-300 items-center">
        <span className="px-6 h-25 flex items-center">
          <div class="relative inline-flex">
  <span class="inline-flex divide-x divide-gray-300 overflow-hidden rounded border border-gray-300 bg-white shadow-sm ">
    <button type="button" class="px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900 focus:relative">
      INDIA
    </button>

    <button type="button" class="px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900 focus:relative" aria-label="Menu">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-4">
        <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5"></path>
      </svg>
    </button>
  </span>

  <div role="menu" class="absolute hidden end-0 top-12 z-auto w-56 overflow-hidden rounded border border-gray-300 bg-white shadow-sm">
    <a href="#" class="block px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900" role="menuitem">
      USA
    </a>

    <a href="#" class="block px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900" role="menuitem">
RUSSIA
    </a>

    <a href="#" class="block px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900" role="menuitem">
      JAPAN
    </a>

    <button type="button" class="block w-full px-3 py-2 text-sm font-medium text-red-700 transition-colors hover:bg-red-50 ltr:text-left rtl:text-right">
      Delete
    </button>
  </div>
</div>
        </span>

        <span className="px-6 h-25 flex items-center text-xl"><IoSearchSharp /></span>
        <span className="px-6 h-25  flex items-center text-xl"><FiUsers /></span>
        <span  className="px-6  h-25 flex items-center text-xl"><PiShoppingCartThin /></span>
        
      </div>


    </header>

  )
}

export default Header