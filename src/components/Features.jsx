import React from 'react'
import { products } from '../../constants/products'
import Specialedition from './Specialedition'

const Features = () => {
    return (
        <>
            <div className=' mt-10 flex flex-col justify-center items-center'>
                <p className='text-sm text-neutral-950 '>360° COLLECTION.</p>
                <hr className='w-16 border-[1] border-black my-2' />
                <h2 className='text-5xl font-bold mb-4 text-gray-950'>FEATURED PRODUCTS</h2>
            </div>


            <div class="p-4 mx-auto lg:max-w-6xl md:max-w-3xl">
                <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">

                    {products.map((p, i) => {
                        return (
                            <div key={i} class="bg-white relative flex border-b-2 border-[#cbba9c] flex-col overflow-hidden hover:border-2 transition-all duration-300">
                                <div class="w-full bg-gray-50">
                                    <a href="javascript:void(0)" class="block">
                                        <img src={p.image} alt="Product 1"
                                            class="w-full object-cover object-top " />
                                    </a>
                                </div>
                                <div class="p-2 flex-1 flex flex-col">
                                    <div class="flex-1">
                                        <a href="javascript:void(0)" class="block border-0 outline-0">
                                            <h5 class="text-sm sm:text-base font-semibold text-slate-900 truncate text-center">{p.title}</h5>
                                        </a>
                                        <div class="flex flex-wrap flex-row-reverse justify-evenly gap-2 mt-3">
                                            <div class="flex  flex-col text-center">

                                                <h6 class="text-lg  font-bold text-slate-900">Rs.</h6>
                                                <h6 class="text-lg  font-bold text-slate-900">{p.price}</h6>
                                                <h6 class="text-sm  text-slate-600"><strike>Rs.{p.mrp}</strike></h6>
                                            </div>
                                            <div class="flex items-center gap-0.5">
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
                                                <svg class="w-3.5 h-3.5 fill-[#CED5D8]" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path
                                                        d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                                                </svg>
                                                <svg class="w-3.5 h-3.5 fill-[#CED5D8]" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path
                                                        d="M7 0L9.4687 3.60213L13.6574 4.83688L10.9944 8.29787L11.1145 12.6631L7 11.2L2.8855 12.6631L3.00556 8.29787L0.342604 4.83688L4.5313 3.60213L7 0Z" />
                                                </svg>
                                            </div>
                                        </div>
                                    </div>

                                    <div className='mx-auto mt-3'>
                                        {
                                            p.colors.map((color, i) => {
                                                return (
                                                    <span key={i} class={`inline-block w-8 h-8 rounded-full border border-gray-300 mr-2`} style={{ backgroundColor: color }}></span>
                                                )
                                            })
                                        }
                                    </div>

                                </div>
                                <div
                                    class="bg-neutral-950 text-amber-50 absolute font-semibold text-sm items-center top-2 text-center w-20 h-8  flex  pl-3    cursor-pointer" title="Wishlist">
                                    {p.discount}
                                </div>
                            </div>
                        )
                    })}









                </div>
            </div >



            <div className=" fixed bottom-4 right-4 text-2xl border-2 border-[#cbba9c]  bg-[#cbba9c] pl-3 w-10 h-10 items-center">
                <button className='bg-'><a href="/">↑</a>
                </button>
            </div>
        </>
    )
}

export default Features