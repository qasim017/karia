import React from 'react'
import image from './assets/pattern-bg.png'

const newsLetter = () => {
  return (
    <>
    <div className='h-[40vh] w-full bg-center bg-gray-200 bg-cover flex justify-center flex-col'
    style={{ backgroundImage: `url(${image})` }}>
        <div className='flex flex-col items-center gap-8'>
            <h2 className='text-5xl font-serif'>SIGN UP FOR OUR NEWSLETTER</h2>
            <div className='flex flex-col gap-3 '>
            <input className='bg-amber-50 w-[880px] h-[44px] pl-3' type="email" placeholder='Your Email Address' />
            <button className='bg-black text-amber-50 font-sans w-[880px] h-[44px] text-center '>SIGN UP</button>

            </div>
         

        </div>

    </div>

    </>
  )
}

export default newsLetter