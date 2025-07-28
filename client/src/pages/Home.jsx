import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Hero from "../components/HomePage/Hero";
import Main from "../components/HomePage/Main";
import RealEstate from "../components/HomePage/LatestRealEstate";
import ServiceHome from "../components/HomePage/serviseHome";

function Home() {
  return (
    <div>
      <Header />
      <Hero />
      <div className="p-20">
        <Main />
        <RealEstate />
        <ServiceHome />
      </div>
      <Footer />
    </div>
  );
}

export default Home;
