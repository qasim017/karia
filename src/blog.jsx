import React from "react";
import m1 from "./assets/post-image1.jpg";
import m2 from "./assets/post-image2.jpg";
import m3 from "./assets/post-image3.jpg";
import BlogCard from "./blogCard";
const blog = () => {
  return (
    <>
      <div>
              <div className="flex flex-row justify-between items-center mt-23">
          <h2 className="font-serif text-3xl">YOU MAY ALSO LIKE</h2>
          <p className="text-gray-600 underline pt-3 text-[16px] font-sans hover:text-gray-900 cursor-pointer">
            VIEW ALL PRODUCTS
          </p>
        </div>
        <div className="flex flex-row justify-between items-center mt-10 mb-8 gap-5">
          <BlogCard image={m1} title={<p>HOW TO LOOK OUTSTADING IN PASTE</p>} />
          <BlogCard image={m2} title={<p>HOW TO LOOK OUTSTADING IN PASTE</p>} />
          <BlogCard image={m3} title={<p>HOW TO LOOK OUTSTADING IN PASTE</p>} />
        </div>
      </div>
    </>
  );
};

export default blog;
