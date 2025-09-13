import React, { useState } from 'react';

const Cunter = () => {
    
    const [count, setCount] = useState(0);

    const increment = () => {
        setCount(count + 1);
    }
    const decrement = () => {
        setCount(count - 1);
    }
    const reset = () => {
        setCount(0);
    }
    
    return (
        <>
            <button onClick={increment}> + </button>
            <button onClick={decrement}> - </button>
            <button onClick={reset}> reset</button>
            <p>{count}</p>
        </>
    )
}

export default Cunter;