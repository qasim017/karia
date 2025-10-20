import React from 'react'

const ProductCard3 = ({image,title,price}) => {
  return (
    <>
 <div className='flex flex-col justify-center gap-4 transition-transform duration-300 ease-in hover:scale-105  '>
        <div>
            <img className="h-[370px] w-[300px] " src={image} />
        </div>
        <div className='text-gray-600 hover:text-gray-900 cursor-pointer'>
            <p>{title}</p>
            <p>{price}</p>

        </div>
    </div>
    </>
  )
}

export default ProductCard3