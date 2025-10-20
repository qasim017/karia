import React from "react";
import { Link } from "react-router-dom";
import p1 from "./assets/visa-card.png";
import p2 from "./assets/master-card.png";
import p3 from "./assets/paypal-card.png";
import s1 from "./assets/dhl-logo.png";
const Footer = () => {
  return (
    <>
      <div className="w-full h-[570px] bg-gray-200 text-black grid grid-cols-4  jstify-center px-65 pt-28 items-center  ">
        <div className="flex flex-col gap-6 mb-10">
          <h2 className="font-serif text-4xl">KAIRA</h2>
          <p className=" max-w-[300px] text-gray-500">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Et
            accusantium, facere soluta veritatis fugit optio odit, autem
            provident architecto sapiente{" "}
          </p>
        </div>
        <div className="flex flex-col gap-6 mb-5">
          <h2 className="font-serif text-2xl ">QUICK LINKS</h2>
          <ul className="font-bold text-gray-700  text-[16px] ">
            <li className="hover:underline ">
              <Link>HOME</Link>
            </li>
            <li className="hover:underline ">
              <Link>ABOUT</Link>
            </li>
            <li className="hover:underline ">
              <Link>SERVICES</Link>
            </li>
            <li className="hover:underline ">
              <Link>SINGLE ITEM</Link>
            </li>
            <li className="hover:underline">
              <Link>CONTACT</Link>
            </li>
          </ul>
        </div>
        <div className="flex flex-col gap-4 mb-1.5">
          <h2 className="font-serif text-2xl ">HELP & INFO</h2>
          <ul className="font-bold text-gray-700 text-[16px]">
            <li className="hover:underline">
              <Link>TRACK YOR ORDER</Link>
            </li>
            <li className="hover:underline ">
              <Link>RETURNS + ECHANGES</Link>
            </li>
            <li className="hover:underline">
              <Link>SHIPPING + DELIVERY</Link>
            </li>
            <li className="hover:underline ">
              <Link>CONTECT US</Link>
            </li>
            <li className="hover:underline ">
              <Link>FIND US EASY</Link>
            </li>
            <li className="hover:underline ">
              <Link>FAQs</Link>
            </li>
          </ul>
        </div>
        <div className="flex flex-col gap-8 ">
          <h2 className="font-serif text-2xl">CONTACT US</h2>
          <div className="flex flex-col gap-6 text-gray-700 font-bold mb-3 text-[16px]">
            <div>
              <p className="text-gray-500">
                Do you have any question or suggestions?{" "}
              </p>
              <p className="pb-1">contact@yourcomany.com</p>
            </div>
            <div>
              <p>Do you need support? Give us a call </p>
              <p>+43 234 456 56</p>
            </div>
          </div>
        </div>
      </div>
      <div className="text-center bg-gray-200 border-2 border-gray-300 text-gray-600 h-[100px] flex flex-row items-center justify-around ">
        <div className="flex flex-row gap-3 ">
          <div className="flex flex-row">
            <p className="text-gray-500">we ship with:</p>
            <img src={s1} />
          </div>
          <div className="flex flex-row">
            <p className="text-gray-500">Payment option:</p>
            <div className="flex flex-row gap-3 ">
              <img src={p1} />
              <img src={p2} />
              <img src={p3} />
            </div>
          </div>
        </div>
        <div>
          <p>
            @Copyright2025 kaira.All rights reserved. Developed by:{" "}
            <span className="text-black">Qasim Arif</span>
          </p>
        </div>
      </div>
    </>
  );
};

export default Footer;
