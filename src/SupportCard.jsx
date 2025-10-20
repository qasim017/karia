
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const SupportCard = ({ icon, title, description }) => {
  return (
    <>
      <div className="flex flex-col justify-center items-center text-center gap-4 pt-6 pb-6 mt-[60px]">
        <div>
          {/* Use the icon prop directly */}
          <FontAwesomeIcon icon={icon} className="text-[30px] text-gray-500" />
        </div>
        <div className="flex flex-col items-center text-center gap-3">
          <h6 className="font-serif text-2xl text-black">{title}</h6>
          <p className="text-gray-400 max-w-[300px] text-[15px] font-sans ">
            {description}
          </p>
        </div>
      </div>
    </>
  );
};

export default SupportCard;