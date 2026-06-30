import React, { useEffect, useState } from 'react'
import Card from './Card'


 
const Todo = () => {

const[todo,setTodo]=useState([])

const api="https://jsonplaceholder.typicode.com/todos/"
useEffect(()=>{
  fetch(api)
  .then((res)=>res.json())
  .then((data)=>{
    console.log(data)
    setTodo(data.slice(0,20))
  })
},[])


  return (
    <div>

        {
            todo.length>0 ? (
                
      <ul style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",width:"100vw",gap:"10px" }}>
        {
          todo.map((item)=>{
            return <Card  key={item.id} title={item.title} status={item.completed}/>
          })
        }
      </ul>
            ):(<h1>Loading...</h1>
            )
        }
      
{/* 
      <ul style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",width:"100vw",gap:"10px" }}>
        {
          todo.map((item)=>{
            return <li key={item.id} style={{border:"2px solid red",backgroundColor:"antiquewhite",borderRadius:"20px" ,height:"120px",padding:"10px"}}>
                <h1>{item.title}</h1>

                {item.completed ?  <h3 style={{color:"green"}}>Task completed</h3>:<h3 style={{color:"red"}}>Task Not completed</h3>}
                 
            </li>
          })
        }
      </ul> */}
    </div>
  )
}

export default Todo
