import React, { useEffect, useState } from "react";
import { FaTachometerAlt } from "react-icons/fa";

const ToggleButton = () => {
  const [isOn, setIsOn] = useState(false);

  useEffect(() =>{
    document.body.style.backgroundColor = isOn ?  "#4CAF50" : "#f4f4f4";
  },[isOn])

  return (
    <>
  <h1> <FaTachometerAlt style={{color: "red", fontFamily: "fontello"}}/> </h1>

  <div
      onClick={() => setIsOn(!isOn)}
    
      style={{
        width: "60px", 
        height: "30px",
        borderRadius: "15px",
        backgroundColor: isOn ? "#4CAF50" : "pink",
   
        display: "flex",
        alignItems: "center",
        justifyContent: isOn ? "flex-end" : "flex-start",
        padding: "5px",
        cursor: "pointer",
        transition: "background-color 0.3s ease, justify-content 0.3s ease",
      }}
    >
      <div
        style={{
          background: "yellow",
          width: "20px",
          height: "20px",
          borderRadius: "50%",
          backgroundColor: "#fff",
          boxShadow: "0 2px 4px rgba(0, 0, 0, 0.3)",
        }}
      />
    </div>
    </>
  );
};

export default ToggleButton;
