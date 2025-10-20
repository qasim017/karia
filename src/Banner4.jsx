import React from 'react'

const Banner4 = () => {
  return (
    <div className="w-full py-[20px] mt-[40px] flex items-center justify-center ">
      <video
        className="w-[1680px] h-[720px] mb-[90px] rounded-lg shadow-lg object-cover"
        autoPlay
       muted
        loop
      >
        <source src="/vedio.mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  )
}

export default Banner4
