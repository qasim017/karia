import React from 'react'
import b1 from './assets/single-image-2.jpg'
const banner3 = () => {
  return (
    <>
    <div className=' bg-gray-200  flex justify-center items-center p-20 mt-20 '>
        <div>
            <img src={b1} className='w-[560px] h-[540px]'/>

        </div>
        <div className='pl-19  bg-white h-[540px] w-[560px] flex flex-col justify-center items-start p-10 gap-10 '>
            <h3 className='text-4xl max-w-[400px]'>CLASSIC WINTER COLLECTION</h3>
            <p className='max-w-[400px] text-gray-600 '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure minima debitis non labore perspiciatis nesciunt facere nobis dolores magni officia placeat eligendi dignissimos, excepturi itaque harum aliquid cupiditate. Similique in nam cum maxime eveniet omnis pariatur accusantium mollitia, a quod asperiores? Vitae impedit fugiat voluptatum recusandae.</p>
            <div>
            <button className='bg-black text-amber-50 p-[10px]'>SHOP COLLECTION</button>
            
        </div>
        </div>
      
    </div>
    </>
  )
}

export default banner3