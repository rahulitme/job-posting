import { useEffect, useState } from "react";

 export const Uf = () =>{
    const [count,setCount] = useState(0)
    const [name, setName] = useState("thapa")



    useEffect(() => {
        console.log(name)
    }, [name]);

return(
    <>
        <h1>dil to pagal hai</h1>
        <p>count:{count}</p>
        <p>{name}</p>

        <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
        <button onClick={() => setCount(count + 1)}>Update</button>
    </>
    
)

};