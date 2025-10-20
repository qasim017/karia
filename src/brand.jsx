import React from 'react'
import b1 from './assets/logo1.png'
import b2 from './assets/logo2.png'
import b3 from './assets/logo3.png'
import b4 from './assets/logo4.png'
import b5 from './assets/logo5.png'
const brand = () => {
  return (
    <>
    <div className='flex flex-row justify-center items-center gap-27 mt-26 mb-20'>
        <img src={b1}/>
        <img src={b2} />
        <img src={b3} />
        <img src={b4} />
        <img src={b5} />

    </div>
    </>
  )
}

export default brand