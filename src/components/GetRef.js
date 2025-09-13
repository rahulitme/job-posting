import React, { useRef } from 'react';

export const GetRefRef = () => {
    const username = useRef(null);
    const password = useRef(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(username.current.value)
        console.log(password.current.value)
        // handle form submission
    };

    return (
        <form onSubmit={handleSubmit}>
        <Before19Input type="text" label="username" ref={username} />
        <Before19Input type="text" label="password" ref={password} />
        <button type="submit">Submit</button>
           
        </form>
    );
};

const Before19Input = ((props, ref) => {

    // const id = userId(); // Commented out as userId is not defined
    return (
        <div htmlFor={props.id}>
            <label>{props.label}</label>
            <input type="text" ref={ref} />
        </div>
    );
});


