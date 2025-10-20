import React from "react";

const ProductCard2 = ({ image2, title }) => {
  return (
    <>
      <div className="flex flex-col justify-center gap-4 transition-transform duration-300 ease-in hover:scale-105 ">
        <div>
          <img src={image2} />
        </div>
        <div>
          <p className="text-gray-500 font-serif cursor-pointer hover:text-gray-800">{title}</p>
        </div>
      </div>
    </>
  );
};

export default ProductCard2;
