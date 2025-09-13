
import React, { useState, useEffect } from 'react';

 export const Customhook = () => {

    const [count, setCount] = useState(0);

    useTitle(count);


    return(
        <button onClick={() => setCount(count + 1)}>Click me</button>
    )
}


const useTitle = (props) => {
    useEffect(() => {
        document.title = "this is my home";
    }, [props]);
}