import React, { useState } from 'react';
import './Hooks.css';

const Index = () => {
    const [count, setCount] = useState(0);
    const [count1, setCount1] = useState(0);
    return (
        <>
            <div className="container state-container">
                <h1>Count: {count}</h1>
            </div>
            <div>
                <button className="state-button" onClick={() => setCount(count + 1)}>Increment</button>
                <div>
                <button className="state-button" onClick={() => setCount(count - 1)}>Deremanetn</button>
                <button className="state-button1" onClick={() => setCount1(count1 - 1)}>Reset</button>
            </div>
            </div>
        </> 
    );
};

export default Index;
