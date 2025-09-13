import React, { useState } from "react";

const ShortCircuite = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [user, setUser] = useState("");

    return (
        <>
            {isLogin && <p>You are logged in</p>}
            <h1>This is a new update</h1>

            <p>{user ? `Hello ${user}` : "Please login"}</p>

            <button onClick={() => setIsLogin(!isLogin)}>Toggle Login</button>
            <button onClick={() => setUser("Anam")}>Add</button>
            <button onClick={() => setUser("")}>Clear</button>
        </>
    );
};

export default ShortCircuite;
