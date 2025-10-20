import React from 'react'
import n1 from "./assets/product-item-2.jpg";
import n2 from "./assets/product-item-3.jpg";
import n3 from "./assets/product-item-7.jpg";
import n4 from "./assets/product-item-10.jpg";
import ProductCard3 from './ProductCard3';
const likeProduct = () => {
  return (
    <>
      <>
     
     <div>
         <div className='flex flex-row justify-between items-center mt-23'>
         <h2 className='font-serif text-3xl'>YOU MAY ALSO LIKE</h2>
         <p className='text-gray-600 underline pt-3 text-[16px] font-sans hover:text-gray-900 cursor-pointer'>VIEW ALL PRODUCTS</p>
         </div>
      
  
     <div className='flex flex-row justify-center items-center gap-8 mt-8'>
         
         <ProductCard3 image={n1} title={"DARK FLORISH ONEPIECE"} price={"$95"}/>
         <ProductCard3 image={n2} title={"DARK FLORISH ONEPIECE"} price={"$95"}/>
         <ProductCard3 image={n3} title={"DARK FLORISH ONEPIECE"} price={"$95"}/>
         <ProductCard3 image={n4} title={"DARK FLORISH ONEPIECE"} price={"$95"}/>
          </div>
 
 
     </div>
    
     </>
    </>
  )
}

export default likeProduct