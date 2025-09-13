// import React from 'react';
// import { BioContext } from "./react";
// import { useContext } from "./react";



// export const Hm = () => {

//     const name = useContext (BioContext);
//     return(
//         <>
//             <h1> {name.name}</h1>
//             <h2> {name.age}</h2>
//         </>
//     )
// }

// export default Hm;


import React from "react";
import { useBioContext } from "./BioProvider";

export const Hm = () => {
    const { name, age, cast } = useBioContext();
    return (
        <>
            <h1>Name: {name}</h1>
            <h2>Age: {age}</h2>
            <h3>Cast: {cast}</h3>
        </>
    );
};

export default Hm;

