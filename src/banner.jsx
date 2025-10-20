import React, { useState } from 'react';
import ProductCard from './ProductCard';
const Banner = () => {
  const images = [
    'banner-image-1.jpg',
    'banner-image-2.jpg',
    'banner-image-3.jpg',
    'banner-image-4.jpg',
    'banner-image-5.jpg',
    'banner-image-6.jpg',
  ];

  const [startIndex, setStartIndex] = useState(0);

  const handlePrev = () => {
    setStartIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 3 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setStartIndex((prevIndex) =>
      prevIndex === images.length - 3 ? 0 : prevIndex + 1
    );
  };

  return (
    <>

    <div className="bg-gray-200">

      <div className="flex flex-col justify-center items-center h-[33vh] text-center gap-6">
        <h1 className="text-6xl font-serif">New Collection</h1>
        <p className="max-w-[600px] text-gray-500">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus
          reprehenderit ipsam nemo fuga, eos consectetur pariatur voluptates
          quis a velit exercitationem assumenda illo aliquam fugit at est quos!
          Debitis, voluptas.
        </p>
      </div>

    
      <div className="relative pr-[210px]">
        <div className="flex justify-center items-center">
               <button
            onClick={handlePrev}
            className="absolute left-6 bg-gray-200 text-gray-600 px-4 py-2 "
          >
            <span className="mr-2 font-bold text-[50px]">&#x2190;</span>
          </button>

          <div className="flex  w-[960px]">
            {images.slice(startIndex, startIndex + 3).map((image, index) => (
              <ProductCard key={index} image={image} />
            ))}
          </div>


          <button
            onClick={handleNext}
            className="absolute right-6 bg-gray-200 text-gray-600 px-4 py-2  "
          >
            <span className='mr-2  text-[50px]'>&#x2192;</span>
          </button>
        </div>
      </div>
    </div>
 
    </>
  );
};

export default Banner;