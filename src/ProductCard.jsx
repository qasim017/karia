import React from 'react'

const ProductCard = ({image}) => {
  return (
    <div className='flex flex-col m-4 w-[950px] transition-transform duration-300 ease-in hover:scale-105 '>
        <div className='overflow-hidden'>
            <img src={image} className='w-[950px] max-w-90' />
        </div>
        <div className='pt-3'>
            <p className='text-[20px] font-serif hover:underline cursor-pointer'>SOFT LEATHER JACKET</p>
            <p className='text-[13px] text-gray-600 max-w-[240px]'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
            <div className='text-[15px] font-serif pt-2 hover:underline cursor-pointer'>
                DISCOVER NOW
            </div>
        </div>
    </div>
  )
}

export default ProductCard