import React from "react";
import Header from "./header";
import Banner from "./banner";
import Support from "./Support";
import Banner2 from "./banner2";
import NewProduct from "./NewProduct";
import Banner3 from "./banner3";
import Selling from "./Selling";
import Banner4 from "./Banner4";
import Banner5 from "./banner5";
import LikeProduct from "./likeProduct";
import Brand from "./brand";
import Blog from "./blog";
import NewsLetter from "./newsLetter";
import Insta from "./insta";
import Footer from "./Footer";
const Home = () => {
  return (
    <>
      <Header />
      <Banner />
      <div className="max-w-7xl mx-auto px-4">
        <Support />
        <Banner2 />
        <NewProduct />
      </div>
      <Banner3 />
      <div className="max-w-7xl mx-auto px-4">
        <Selling />
      </div>
      <Banner4 />
      <Banner5 />
      <div className="max-w-7xl mx-auto px-4">
        <LikeProduct />
        <Blog />
        <Brand/>
      </div>
      <NewsLetter />
      <Insta/>
      <Footer/>
    </>
  );
};

export default Home;
