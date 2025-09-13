import React from 'react';
import { BioContext } from "./react";
import { useContext } from "./react";



export const Home1 = () => {

    const name = useContext (BioContext);
    return(
        <>
            <h1> {name.name}</h1>
            <h2> {name.age}</h2>
        </>
    )
}

export default Home1;