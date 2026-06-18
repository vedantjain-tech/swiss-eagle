import React from 'react'
const cards=[
    {
        id:1,
        image:'https://rolex-1.myshopify.com/cdn/shop/files/Collection-1_42996848-0f7e-4b78-93a7-9847d1d1821f.jpg?v=1613506289&width=1500',
        title:'Chronograph 100M',
        description:'Timers Villa'

    },
    {
        id:2,
        image:'https://rolex-1.myshopify.com/cdn/shop/files/collection-img.jpg?v=1613506305&width=1500',
        title:'Men’s Maiden',
        description:'A Friend of a Man'
    },
    {
        id:3,
        image:'https://rolex-1.myshopify.com/cdn/shop/files/collection-3_14fa998b-de23-467a-a67c-86dc321fa7bd.jpg?v=1613506289&width=1500',
        title:'Thin Dial',
        description:'Complete Mechanical'
    },
]
const Gallery = () => {
  return (
   <section className=''>
    <div className='grid-cols-3 grid gap-8 mx-auto max-w-300'>

        {cards.map((card)=>(
            <div key={card.id} className='flex flex-col text-center'>
                <img src={card.image} alt={card.title} className='object-cover '/>
                    <h3 className='text-xl mt-6 text-[#cbba9c]  mb-2'>{card.title}</h3>
                    <p className='text-sm'>{card.description}</p>
                
            </div>
        ))}




   </div>




   </section>
   
  )
}

export default Gallery