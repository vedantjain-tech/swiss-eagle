import React from 'react'

const dials = ["https://rolex-1.myshopify.com/cdn/shop/files/client-6.png?v=1613158516&width=550",
    "https://rolex-1.myshopify.com/cdn/shop/files/client-1_27bac86a-43a3-4391-a277-d33dddb418c4.png?v=1613505808&width=550",
    "https://rolex-1.myshopify.com/cdn/shop/files/client-3_8c34bb1d-cc02-4d39-aed2-bae3a7b8ba14.png?v=1613505808&width=550",
    "https://rolex-1.myshopify.com/cdn/shop/files/client-5_aef3a8a3-a4aa-44a6-a310-bec05ca1494b.png?v=1613505808&width=550",
    "https://rolex-1.myshopify.com/cdn/shop/files/client-5_037a590e-f6b0-4bab-ab4d-f6972042714e.png?v=1613505808&width=550"

]






const Dial = () => {
    return (
        <section className=''>

            <div className=' mt-34 flex flex-col justify-center items-center'>
                <p className='text-sm text-neutral-950 '>A VARIETY OF 300+ COLLECTION.</p>
                <hr className='w-16 border-[1] border-black my-2' />
                <h2 className='text-5xl font-bold mb-4 text-gray-950'>CHOOSE A DIAL</h2>
                <p className='max-w-xl text-center text-gray-900 mb-8'>This is the best in class effective watches from the luxury brand watch.co and gizmo. Lot of efforts. Take a peek look into it.</p>
            </div>



            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 max-w-7xl mx-auto">
                {dials.map((dial, index) => (
                    <div key={index} className="flex justify-center">
                        <img src={dial} alt={`Dial ${index + 1}`} className="w-1/2 rounded-lg " />
                    </div>
                ))}
            </div>


        </section>
    )
}

export default Dial