// import { useId } from 'react';
// export const UserId = () => {

//     const nameId = useId();
//     const emailId = useId();
//     const phoneId = useId();


//     const submit = () => {
//         alert("You are submitted")
//     }

// return (
//     <div>
//         <label htmlFor={ nameId}>Name</label>
//         <input type="text" id={ nameId} name="name"></input>

//         <label htmlFor={emailId}>Email</label>
//         <input type="email" id ={emailId} name="email"></input>


//         <label htmlFor={phoneId}>Email</label>
//         <input type="email" id ={phoneId} name="email"></input>

//         <button onClick={submit}>Submit</button>
//     </div>
// )
// } 
// export default UserId;

import { useId } from 'react';

import './userid.css';

export const UserId = () => {

    const submit = () => {
                alert("You are submitted")
            }


const id = useId();
return(

    <div>
          <label htmlFor={ id +"nameId"}>Name</label>
         <input type="text" id={id +"nameId"} name="name"></input>
    
            <label htmlFor={id + "emailId"}>Email</label>
             <input type="email" id ={id + "emailId"} name="email"></input>
    
    
             <label htmlFor={id + "phoneId"}>Email</label>
            <input type="email" id ={id + "phoneId"} name="email"></input>
    
             <button onClick={submit}>Submit</button>
         </div>


)
}
export default UserId;
