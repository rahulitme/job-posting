// const Welcome = ({ onClick }) => {
//     return <button onClick={onClick}>Click Me</button>;
//   };
  
//   export const Solo1 = () => {
//     const handleUser = (user) => {
//       alert(`Hey ${user}`);
//     };
  
//     return (
//       <>
//         <Welcome onClick={() => handleUser("Vinod")} />
//       </>
//     );
//   };

// export const Solo1 = () => {
//     const user = "aman";

//     return(
//         <>
//         <h1>{1+2}</h1>
        
//         <h1>name :{user}</h1>
//         </>
//     )

// };

// import { useState } from 'react';

// export const Solo1 = () => {
//     const [name, setName] = useState('');
//     const [email, setEmail] = useState('');

//     const handleNameChange = (e) => setName(e.target.value);
//     const handleEmailChange = (e) => setEmail(e.target.value);

//     return (
//         <>
//             <h1>{1 + 2}</h1>
//             <h1>Name: {name}</h1>
            
//             <input 
//                 type="text" 
//                 value={name} 
//                 onChange={handleNameChange} 
//                 placeholder="Enter your name" 
//             />
//             <br />
            
//             <h1>Email: {email}</h1>
            
//             <input 
//                 type="email" 
//                 value={email} 
//                 onChange={handleEmailChange} 
//                 placeholder="Enter your email" 
//             />
//         </>
//     );
// };



import React from 'react';

const popo = [
  {
    name: 'aman',
    age: '12',
    roll: '12',
    school: '12',
  }
];

export const Solo1 = () => {
  return (
    <>
      <h1>Name: {popo[0].name}</h1>
      <h1>Age: {popo[0].age}</h1>
      <h1>Roll: {popo[0].roll}</h1>
      <h1>School: {popo[0].school}</h1>
    </>
  );
};


