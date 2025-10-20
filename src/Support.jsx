
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalendar, faBagShopping, faGift, faRecycle } from '@fortawesome/free-solid-svg-icons';
import SupportCard from './SupportCard';

const Support = () => {
  return (
    <div className="flex flex-row justify-center items-center gap-12">
      <SupportCard
        icon={faCalendar} 
        title="Book An Appointment"
        description="Lorem ipsum dolor sit amet consectetur adipisicing "
      />
      <SupportCard
        icon={faBagShopping}
        title="Pick Up In Store"
        description="Lorem ipsum dolor sit amet consectetur adipisicing "
      />
      <SupportCard
        icon={faGift}
        title="Special Packaging"
        description="Lorem ipsum dolor sit amet consectetur adipisicing "
      />
      <SupportCard
        icon={faRecycle}
        title="Free Global Returns"
        description="Lorem ipsum dolor sit amet consectetur adipisicing "
      />
    </div>
  );
};

export default Support;