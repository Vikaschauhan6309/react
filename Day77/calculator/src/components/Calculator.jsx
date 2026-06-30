import React, { useState } from 'react'

const Calculator = () => {
    const[number,setNumber]=useState("0")

    const handleButton=(e)=>{
       
      let operators=["+","-","*","/"]
       let enteredvalue=e.target.innerText


       if(number==0 && operators.includes(enteredvalue))return
       if(operators.includes(number[number.length-1]) && operators.includes(enteredvalue) && number[number.length-1]==enteredvalue){
        return
       }
       if(operators.includes(number[number.length-1]) && operators.includes(enteredvalue)  && number[number.length-1]!=enteredvalue){
        setNumber(number.slice(0,number.length-1)+enteredvalue)
        return
       }

      if(number==0){
        setNumber(enteredvalue)
      }
       else{
         setNumber((prev)=>prev+enteredvalue)
       }
     
    }
  return (
    <>
      <div style={{border:"2px solid red",height:"50vh",width:"50vw"}}>
        <div style={{border:"2px solid red",height:"10vh",width:"48vw",margin:"10px"}}>
            {number}
        </div>
        <div>
            <button onClick={handleButton}>9</button>
            <button onClick={handleButton}>8</button>
            <button onClick={handleButton}>7</button>
            <button onClick={handleButton}>+</button>
            <br />
            <button onClick={handleButton}>6</button>
            <button onClick={handleButton}>5</button>
            <button onClick={handleButton}>4</button>
            <button onClick={handleButton}>-</button>
            <br />
            <button onClick={handleButton}>3</button>
            <button onClick={handleButton}>2</button>
            <button onClick={handleButton}>1</button>
            <button onClick={handleButton}>*</button>
            <br />
            <button onClick={()=>{
              try{
                let result=eval(number)
                setNumber(result.toString())
            }
          
        catch(error){
            setNumber("error")  
          }
        
             } }>=</button>
            <button onClick={()=>setNumber("")}>C</button>
            
        </div>
      </div>
    </>
  )
}

export default Calculator


// import React, { useState } from "react";

// const Calculator = () => {
//   const [value, setValue] = useState("");

// //   const handleButton = (num) => {
    
// //     setValue((prev)=>prev+num)
// //   };

// const handleButton=(e)=>{
//     console.log(e.target.innerText)
//     setValue((prev)=>prev+e.target.innerText)
// }

//   return (
//     <>
//       <h1>{value}</h1>

//        <button onClick={handleButton}>9</button>
//        <button onClick={handleButton}>8</button>
//        <button onClick={handleButton}>7</button>
//       {/* <button onClick={() => handleButton(1)}>1</button>
//       <button onClick={() => handleButton(2)}>2</button>
//       <button onClick={() => handleButton(9)}>9</button> */}
//     </>
//   );
// };

// export default Calculator;