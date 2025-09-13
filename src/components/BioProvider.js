import React, { createContext, useContext } from "react";

// Create the context
export const BioContext = createContext();

// Provider component
export const BioProvider = ({ children }) => {
    const name = "Rahul";
    const age = 25;
    const cast = "Hindu";

    return (
        <BioContext.Provider value={{ name, age, cast }}>
            {children}
        </BioContext.Provider>
    );
};

// Custom hook to use the context
export const useBioContext = () => {
    const context = useContext(BioContext);

    if (!context) {
        throw new Error("Component must be wrapped with BioProvider");
    }

    return context;
};

export default BioProvider;
