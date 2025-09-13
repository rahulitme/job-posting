import React from "react";
import ReusableSection from "./components/ReusableSection";

const Home = () => {
  const handleClick = () => {
    alert("Home button clicked!");
  };

  return (
    <ReusableSection
      headerText="Welcome to Home Page"
      cardTitle="Card 1"
      cardDescription="This is a reusable card"
      buttonText="Click Me"
      onButtonClick={handleClick}
    />
  );
};

export default Home;
