
import { useReducer } from 'react';

const Usredu  = () =>{
    const reducer = ( state ,action) =>{
         console.log(state, action);


         if(action.type === "increment"){
            return state+1
         }
         if(action.type === "decrement"){
            return state -1
         }
    };
    


const [state ,dispatch] = useReducer(reducer,0);
    return(
        <div>
            <button onClick={() => dispatch({ type: "increment" })}>Increment</button>
            <button onClick={() => dispatch({ type: "decrement" })}>Decrement</button>
            <h1>{state}</h1>
        </div>
    )
}

export default Usredu;
