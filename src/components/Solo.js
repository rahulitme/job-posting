import React from "react";
import seriesData from "../api/seriesData.json";
import Seriescard from "./Seriescard";

const Solo = (props) => {
  return (
    <ul>
  {seriesData.map((currentElement) => (
    <Seriescard key={currentElement.id} current={currentElement} />
  ))}
</ul>
  
  )};

export default Solo;
