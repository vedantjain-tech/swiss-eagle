import React from 'react'
import { MdDescription } from 'react-icons/md'

const h = [
  {
    id: 1,
    img: 'https://rolex-1.myshopify.com/cdn/shop/articles/blog4.jpg?v=1485167450&width=720',
    title: 'ram m  ',
    date: 'January 31',
    comment: '1',
    description: 'Creators of the man made watches',
    content: 'Adipiscing enim eu turpis egestas pretium aenean pharetra magna ac. Eu ultrices vitae auctor eu augue ut lectus arcu bibendum. Elementum nisi quis.',
    tag: "Casio,Rolex"
  },

  {
    id: 2,
    img: 'https://rolex-1.myshopify.com/cdn/shop/articles/blog12.jpg?v=1485168301&width=720',
    title: 'ram m ',
    date: 'January 27',
    comment: '2',
    description: 'A Lubricant-Free Watch For Perfect Men',
    content:
      'Aliquam sem et tortor consequat id porta nibh venenatis cras. Mollis aliquam ut porttitor leo a diam sollicitudin. Venenatis lectus magna fringilla urn.',
    tag: "Casio,Titanic"

  },

  {
    id: 3,
    img: 'https://rolex-1.myshopify.com/cdn/shop/articles/blog10_518c7ab0-ce3f-4092-a34a-be939cb0b851.jpg?v=1485167950&width=720',
    title: 'ram m ',
    date: 'January 27',
    comment: '2',
    description: '   Modern Digital Jump-Seconds Display',
    content: 'Maecenas volutpat blandit aliquam etiam. Integer malesuada nunc vel risus commodo viverra maecenas. Gravida quis blandit turpis cursus in.&nbsp;.',
    tag: "Rolex,Titanic"
  }

]










const Blog = () => {
  return (
    <section>

      <div className=' mt-10 flex flex-col justify-center items-center'>
        <p className='text-sm text-neutral-950 '>  HAPPENINGS AROUND  </p>
        <hr className='w-16 border-[1] border-black my-2' />
        <h2 className='text-5xl font-bold m text-gray-950'>OUR BLOG</h2>
      </div>









      <div className="flex flex-row ">

        <div className="flex gap-10   justify-center items-center mb-96 mt-8 p-10">
          {h.map((item, i) => (
            <div key={i} className="blog-card flex-col flex gap-5">
              <div>
                <img src={item.img} width={500} alt={item.description} />
              </div>



              <div className='flex flex-col gap-6 '>
                <div className='flex divide-x '>
                  <span className='capitalize px-4'>{item.title}</span>
                  <span className=' px-4'>{item.date}, 2017</span>
                  <span className=' px-4'>{item.comment} Comments</span>
                </div>
                <p className="description">{item.description}</p>
                <p className="content">{item.content}</p>
                <p className="tags text-black text-sm"><span className='text-[#cbba9c]'>Tags:</span> {item.tag}</p>
                <button className=' text-[#cbba9c] flex mt-5 border-2 border-[#cbba9c] w-30 h-10 items-center pl-3.5'>READ MORE</button>
              </div>
            </div>
          ))}
        </div>
      </div>





    </section>
  )
}

export default Blog