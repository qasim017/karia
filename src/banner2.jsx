import m1 from "./assets/cat-item1.jpg";
import m2 from "./assets/cat-item2.jpg";
import m3 from "./assets/cat-item3.jpg";

import React from "react";
import ProductCard2 from "./ProductCard2";
const banner2 = () => {
  return (
    <>
      <div className="flex flex-row justify-center items-center gap-8 mt-16 mb-16">
        <ProductCard2 image2={m1} title={"SHOP FOR MEN"} />
        <ProductCard2 image2={m2} title={"SHOP FOR WOMEN"} />
        <ProductCard2 image2={m3} title={"SHOP ACCESSORIES"} />
        
      </div>
      
    </>
  );
};

export default banner2;
