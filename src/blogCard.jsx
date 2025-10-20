import React from 'react'

const blogCard = ({image ,title}) => {
  return (
   <>
   
   <div className='flex flex-col  gap-3 mb-[40px]'>
    <div>
        <img src={image} />
        
    </div>
    <div className=' max-w-[420px] flex flex-col '>
        <p className='text-[14px] text-gray-500'>FASHION / JUL 11,2025</p>
        <p className='text-[22px]'>{title}</p>
        <p className='pt-[7px]  max-w-[360px] text-gray-500'>Lorem ipsum dolor, sit amet consectetur. Impedit accusamus iure autem eveniet incidunt.</p>

    </div>
   </div>
   </>
  )
}

export default blogCard