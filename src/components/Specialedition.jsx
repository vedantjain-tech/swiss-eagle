import React from 'react'
import Gallery from './Gallery'

const Specialedition = () => {
  return (
   <>     <section className=' max-w-7xl mx-auto'>

      <div className='   flex flex-col justify-center items-center mt-20'>
        <p className='text-sm text-neutral-950 '>A COMPANION FOR YOU</p>
        <hr className='w-16 border-[1] border-black my-2'></hr>
        <h2 className='text-5xl font-bold mb-4 text-gray-950'>SPECIAL EDITION</h2>
      </div>


      <div className='grid-cols-2 grid  mt-10 gap-4 mx-20'>


        <div className='flex border-2 border-gray-300 py justify-center items-center '>
          <img src="https://rolex-1.myshopify.com/cdn/shop/products/Chronographwatch2.jpg?v=1682059033&" width={500} alt="" />
        </div>


        <div className=''>
          <h1 className=' text-4xl pl-10'> Chronograph Watch</h1>
          <div class="flex items-center gap-0.5 pl-11 mt-4">
            <svg class="w-3.5 h-3.5 fill-[#cbba9c]" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
            </svg>
            <svg class="w-3.5 h-3.5 fill-[#cbba9c]" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
            </svg>
            <svg class="w-3.5 h-3.5 fill-[#cbba9c]" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
            </svg>
            <svg class="w-3.5 h-3.5 fill-[#cbba9c]" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
            </svg>
            <svg class="w-3.5 h-3.5 fill-[#cbba9c]" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
            </svg>
          </div>
          <p className=' text-gray-900  text-sm pl-11 mt-6'>In daily life, watches are more significant. Watches are available in a wide variety of styles for both men and women. That makes it simple to see the time. Also,...</p>
          <div className=' flex  gap-10 flex-row '>
            <div className=' text-sm  mt-6 pl-10'>Price:</div>
            <div className=' flex pl-16  gap-2 mt-6 '>
              <h6 class="text-lg  font-semibold text-slate-900"> Rs.3,400.00</h6>
              <h6 class="text-[12px] mt-1 text-slate-500"><strike>Rs.4,100.00</strike></h6>
            </div>
          </div>



          {/* size */}
          <div className=' flex  gap-10 flex-row '>
            <div className=' text-sm  mt-6 pl-10'>Size:</div>
            <div className=' flex pl-16  gap-2 mt-6 '>
              <span className='border border-gray-300   cursor-pointer  text-sm px-3 py-1.5  hover:border-gray-900 hover:text-black transition-all duration-700  after:bg-black  ' >24mm</span >
              <span className='border border-gray-300   cursor-pointer  text-sm px-3 py-1.5  hover:border-gray-900 hover:text-black transition-all duration-700  after:bg-black  ' >28mm</span >
            </div>
          </div>


          {/* color */}
          <div className=' flex  gap-10 flex-row '>
            <div className=' text-sm  mt-6 pl-10'>Color:</div>
            <div className=' flex pl-16  gap-2 mt-6 '>
              <span className='border border-gray-300   cursor-pointer  text-sm h-10 w-10  hover:border-gray-900 hover:text-black transition-all duration-700  after:bg-black  ' >
                <img className='h-full w-full object-cover object-center' src="https://rolex-1.myshopify.com/cdn/shop/products/Chronographwatch2.jpg?v=1682059033&" alt="" />
              </span >
              <span className='border border-gray-300   cursor-pointer  text-sm h-10 w-10  hover:border-gray-900 hover:text-black transition-all duration-700  after:bg-black  ' >
                <img className='h-full w-full object-cover object-center' src="https://rolex-1.myshopify.com/cdn/shop/products/Quartz2.jpg?v=1682060318&width=260" alt="" />
              </span >
            </div>
          </div>



          {/* material */}
          <div className=' flex  gap-10 flex-row '>
            <div className=' text-sm  mt-6 pl-10'>Material:</div>
            <div className=' flex pl-16  gap-2 mt-6 '>
              <span className='border border-gray-300   cursor-pointer  text-sm px-3 py-1.5  hover:border-gray-900 hover:text-black transition-all duration-700  after:bg-black  ' >Leather</span >
              <span className='border border-gray-300   cursor-pointer  text-sm px-3 py-1.5  hover:border-gray-900 hover:text-black transition-all duration-700  after:bg-black  ' >Stainless Steel</span >
            </div>
          </div>



          {/* availality */}
          <div className=' flex  gap-10 flex-row '>
            <div className=' text-sm  mt-6 pl-10'>Availablity:</div>
            <div className=' flex pl-16  gap-2 mt-6 '>
              <span>9 In stock</span>
            </div>
          </div>













          {/* quantity */}




          <div className=' flex  gap-10 flex-row '>
            <div className=' text-sm  mt-6 pl-10'>Quantity:</div>
            <div className=' flex pl-16  gap-2 mt-6 '>
              <button className='cursor-pointer hover:bg-gray-200'>----</button>
              <span className='px-12 border-r  border-s   border-r-gray-300 border-s-gray-300 '>1</span>
              <button className='cursor-pointer hover:bg-gray-200'>+</button>
            </div>
          </div>
          <button className=' mt-6 ml-11 px-6 py-2 border-2 border-[#cbba9c] text-amber-50 hover:bg-[#cbba9c] hover:text-white transition-all duration-300 '>SHOP NOW</button>
          <button className=' mt-6 ml-11 px-6 py-2 border-2 border-[#cbba9c] text-amber-50 hover:bg-[#cbba9c] hover:text-white transition-all duration-300 '>SHOP NOW</button>






        </div>
 {/* vertical image */}
         <div className='flex border-2 border-gray-300 py justify-center items-center '>
          <img src="https://rolex-1.myshopify.com/cdn/shop/products/product-11.jpg?v=1540786610&width=600" width={500} alt="" />
        </div> 

      </div>


      <div className='flex mt-4 mb-8 pl-20 gap-4 items-start'>

 <div className='flex   py justify-center items-center border-2 border-transparent hover:border-gray-900 hover:text-black transition-all duration-300'>
          <img src="https://rolex-1.myshopify.com/cdn/shop/products/Chronographwatch2.jpg?v=1682059033&" width={150} alt="" />
        </div>
        
        
        
        
  <div className='flex py justify-center items-center border-2 border-transparent hover:border-gray-900 hover:text-black transition-all duration-300'>
          <img src="https://rolex-1.myshopify.com/cdn/shop/products/product-11.jpg?v=1540786610&width=600" width={150} alt="" />
        </div>


        
  <div className='flex  py justify-center items-center border-2 border-transparent hover:border-gray-900 hover:text-black transition-all duration-300 '>
                <img src="https://rolex-1.myshopify.com/cdn/shop/products/Quartz2.jpg?v=1682060318&width=260" width={150} alt="" />
        </div>
        
        
     
      </div>
    </section>

    </>
  )
}

export default Specialedition