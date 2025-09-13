import React, { useState } from 'react';

const Lf = () => {

    const[inputValue, setInputValue] = useState("");
    return (
        <div>
            <InputComponent inputValue ={inputValue} setInputValue = {setInputValue} />
            <DisplayComponent inputValue  = {inputValue}/>
        </div>
    );
}

export default Lf;


const InputComponent = ({inputValue,setInputValue}) =>{
    
    return(
     
        <input type = "text" placeholder="enter the name" value ={inputValue} 
        onChange={(e) => setInputValue(e.target.value)} />
    );
    };

    const DisplayComponent = ({inputValue}) =>{
        return (
            <p>this is my home{inputValue}</p>
        );
    };
         

    
