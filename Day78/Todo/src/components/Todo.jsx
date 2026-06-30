import React, { useState } from 'react'


const Todo = () =>  {

    const[inputValue,setInputValue]=useState("")
    const[task,setTask]=useState([])
    const[date,setDate]=useState("")

    const handleInput=(e)=>{
     let value=e.target.value
     setInputValue(value)
  }
      
   
    const handleform=(e)=>{
    e.preventDefault()
    if(! inputValue) return;
    if(task.includes(inputValue)){
        setInputValue("")
        return;
    }  
     setTask((prev)=>[...prev,inputValue])
     
   setInputValue(" ")
  
    }

    //delete

  const handleDelete=(value)=>{

    console.log(task)
    console.log(value)

    const updated=task.filter((item)=> item!=value)
     setTask(updated)
  }
    



  return (
    <div>
        <header>
            TODO LIST
        </header>
      <form onSubmit={handleform}>
        <input type="text" value={inputValue} onChange={handleInput}/>

        <button type='submit'>Add Task</button>
      </form>

      <div style={{border:"2px solid red",height:"50vh",width:"80vw"}}>
         <ul>
            {task.map((item,index)=>{
                return <li key={index} style={{border:"3px solid blue" ,height:"50px",width:"auto-fit",fontSize:"3rem",display:"flex"}}>
                   <span>{item}</span> 
                   <button>CHECK</button> 
                   <button onClick={()=>handleDelete(item)}>DELETE</button>
                    </li>
            })}
         </ul>
      </div>
    </div>
  )
}
  

export default Todo
