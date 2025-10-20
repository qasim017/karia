import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <>
      <div className="flex items-center  bg-gray-200 h-[77px] shadow-md border-2 border-gray-300 sticky">
        <div>
          <Link to="/" className="font-serif text-[40px] pl-5">
            KARIA
          </Link>
        </div>

        <div>
          <ul className="flex justify-center flex-row gap-23 font-sans text-[17px] pl-[400px]">
            <li className='hover:text-gray-500'>
              <Link to="/">HOME</Link>
            </li>
            <li className='hover:text-gray-500'>
              <Link to="/shop">SHOP</Link>
            </li>
            <li className='hover:text-gray-500'>
              <Link to="/blog">BLOG</Link>
            </li>
            <li className='hover:text-gray-500'>
              <Link to="/page">PAGE</Link>
            </li>
            <li className='hover:text-gray-500'>
              <Link to="/contact">CONTACT</Link>
            </li>
          </ul>
        </div>
        <div className="pl-[340px] flex flex-row gap-8 text-[17px] justify-center items-center font-sans ">
            <Link>WHISHLIST(0)</Link>
            <Link>CART(0)</Link>
            <div className='text-[22px]'>
            <FontAwesomeIcon icon={faSearch} />
            </div>
        </div>
      </div>
    </>
  );
};

export default Header;