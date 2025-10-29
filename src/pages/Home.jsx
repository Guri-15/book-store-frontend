import React from "react";
import HeroSection from "../components/HeroSection";
import FeaturesSection from "../components/FeaturesSection";
import CategoriesSection from "../components/CategoriesSection";
import BooksTabSection from "../components/BooksTabSection";
import AudiobookSection from "../components/AudioBookSection";

const Home = () => {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <CategoriesSection />
      <BooksTabSection />
      <AudiobookSection />
    </>
  );
};

export default Home;
