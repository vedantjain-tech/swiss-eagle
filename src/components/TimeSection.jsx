import React from 'react'
import Features from './Features'

const TimeSection = () => {
    return (




        <div>
            <section className='bg-gray-400 h-screen grid grid-cols-2'>

                <div className='bg-amber-300 relative after:bg-white/10 after:skew-x-16 after:h-full after:w-1/2 after:absolute after:top-0 after:-left-32 after:-translate-x-96 hover:after:-translate-x-5 overflow-hidden z-2000 after:transition-all after:duration-200'>


                    <img
                        src="https://rolex-1.myshopify.com/cdn/shop/files/home.jpg?v=1613506289"
                        className="w-full h-full object-cover object-center"
                        alt="Big Watch"
                    />
                    <div className="flex flex-col w-full gap-5 absolute bottom-10 left-10  z-1000 ">
                        <h2
                            className="text-5xl md:text-5xl font-bold"
                            style={{ fontFamily: "jost,sans-serief", color: "#D2BE98", letterSpacing: "8px" }}
                        >
                            TIME
                        </h2>
                        <p className="text-3xl text-gray-200 font-normal">Unique Watches from Classic Collections</p>

                        <div className="flex">
                            <button className="mt-4 px-4 py-3 border-2 border-[#D2BE98] text-sm text-[#ffffff] hover:bg-[#D2BE98] hover:text-black transition-all duration-700">
                                BUY NOW
                            </button>
                        </div>

                    </div>
                </div>











                {/* top left img */}






                <div className='bg-cyan-400'>
                    <div className='grid grid-cols-2 h-1/2 '>
                        <div className='bg-red-500 relative  after:bg-white/10 after:skew-x-16 after:h-full after:w-1/2 after:absolute after:top-0 after:-left-32 after:-translate-x-32 hover:after:translate-x-12 overflow-hidden after:transition-all after:duration-200'>
                            <img
                                src="https://rolex-1.myshopify.com/cdn/shop/files/slider3-1.jpg?v=1613506269&width=1500"
                                className="w-full absolute h-full object-cover object-center group-hover:scale-105 transition duration-500"
                                alt="Watch A"
                            />
                            <div className="absolute gap-10  inset-0 flex flex-col justify-center items-center">
                                <h3 className="text-5xl  font-bold" style={{ fontFamily: "jost,sans-serief", color: "#D2BE98", letterSpacing: "6px" }}>
                                    DITRACK
                                </h3>
                                <h2 className='text-3xl text-amber-50'>
                                    Handsome Watches
                                </h2>
                                <button className="mt-4 px-4 py-2 border-2 border-[#D2BE98] text-[#ffffff] hover:bg-[#D2BE98] hover:text-black transition-all duration-700">
                                    BUY NOW
                                </button>
                            </div>
                        </div>












                        {/* top right image */}
                        <div className='bg-red-500 relative  after:bg-white/10 after:skew-x-16 after:h-full after:w-1/2 after:absolute after:top-0 after:-left-32 after:-translate-x-32 hover:after:translate-x-12 overflow-hidden after:transition-all after:duration-200'>
                            <img
                                src="https://rolex-1.myshopify.com/cdn/shop/files/banner2.jpg?v=1613506430&width=1500"
                                className="w-full h-full absolute object-cover group-hover:scale-105 transition duration-500 brightness-[0.8]"
                                alt="Watch B"
                            />
                            <div className="absolute gap-10 inset-0 flex flex-col justify-center items-center">
                                <h3 className="text-5xl font-bold" style={{ fontFamily: "jost,sans-serief", color: "#D2BE98", letterSpacing: "6px" }}>
                                    SANTEX
                                </h3>
                                <h2 className='text-3xl text-amber-50'>
                                    International Brand
                                </h2>
                                <button className="mt-4 px-4 py-2 border-2 border-[#D2BE98] text-[#ffffff] hover:bg-[#D2BE98] hover:text-black transition-all duration-700">
                                    VIEW ALL
                                </button>
                            </div>
                        </div>
                    </div>







                    {/* bottom wide image */}




                    <div className='bg-indigo-500 h-1/2 relative after:bg-white/10 after:skew-x-25 after:h-full after:w-1/2 after:absolute after:top-0 after:-left-32 after:-translate-x-96 hover:after:translate-x-0 after:transition-all after:duration-200'>  <img
                        src="https://rolex-1.myshopify.com/cdn/shop/files/banner2.jpg?v=1613506430&width=1500"
                        className="w-full h-full absolute object-cover brightness-[0.8]"
                        alt="Watch C"
                    />
                        <div className="absolute gap-10 inset-0 flex flex-col justify-center items-center">
                            <h3 className="text-5xl  font-bold" style={{ fontFamily: "jost,sans-serief", color: "#D2BE98", letterSpacing: "8px", }}>
                                GIZMO
                            </h3>
                            <h2 className='text-3xl text-amber-50 '>
                                Classic Watch Collections
                            </h2>
                            <button className="mt-4 px-4 py-2 border-2border-[#D2BE98] text-[#ffffff] hover:bg-[#D2BE98] hover:text-black transition-all duration-700  after:bg-black   ">
                                VIEW COLLECTION
                            </button>
                        </div>
                    </div>
                </div>

            </section>
            
        </div>
    )
}

export default TimeSection


