import React from "react";
import { HeaderUtilityBar,MainNavBar,HeroBanner } from "./components/HeaderUtilityBar";
import DegreeCarousel from "./components/Card";
import Courses from "./components/Courses";
import TopicPills from "./components/PopularTopic";
import FAQSection from "./components/FaqSection";
import TopicCardsGrid from "./components/OfferSection";
import LearningProgramOfferings from "./components/Prgramme";
import CtaBanner from "./components/Banner";
import Footer from "./components/Footer";

const App = () => {
    const numToRender = 12;
  const loopArray = Array.from({ length: numToRender });
  return (
    <div className="min-h-screen bg-white font-[Inter]">
      <HeaderUtilityBar />
      <MainNavBar />
      <HeroBanner />
       <DegreeCarousel />
       <Courses />
       <TopicPills />
       {loopArray.map((index)=>(
        <Courses key={index}/>
        ))}
       <FAQSection/>
       <TopicCardsGrid />
       <LearningProgramOfferings />
       <CtaBanner />
       <Footer />
    </div>
  );
};

export default App;