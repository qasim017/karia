import React from "react";
import k1 from "./assets/insta-item1.jpg";
import k2 from "./assets/insta-item2.jpg";
import k3 from "./assets/insta-item3.jpg";
import k4 from "./assets/insta-item4.jpg";
import k5 from "./assets/insta-item5.jpg";
import k6 from "./assets/insta-item6.jpg";
const insta = () => {
  return (
    <>
      <div className="flex w-full overflow-hidden absolute"> 
        <img className="w-1/6 object-cover" src={k1} />
        <img className="w-1/6 object-cover" src={k2} />
        <img className="w-1/6 object-cover" src={k3} />
        <img className="w-1/6 object-cover" src={k4} />
        <img className="w-1/6 object-cover" src={k5} />
        <img className="w-1/6 object-cover" src={k6} />
      </div>
      <div>
        <button className="bg-black text-white relative left-[44%] top-[290px] w-[230px] h-[35px] text-center mb-30">Follow us on instagram</button>
      </div>

    </>
  );
};

export default insta;
