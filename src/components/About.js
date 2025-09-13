import React from "react";
import ReusableSection from "./components/ReusableSection";

const About = () => {
  const handleContact = () => {
    alert("Contact button clicked!");
  };

  return (
    <ReusableSection
      headerText="About Us"
      cardTitle="Our Mission"
      cardDescription="We build awesome React apps!"
      buttonText="Contact Us"
      onButtonClick={handleContact}
    />
  );
};

export default About;
