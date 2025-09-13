import React from "react";
import { useBioContext } from "./BioProvider";

export const Services = () => {
    const { name, age } = useBioContext();
    return (
        <>
            <h1>{name}</h1>
            <h2>{age}</h2>
        </>
    );
};

export default Services;