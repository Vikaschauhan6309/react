import React from 'react'

const Card = (props) => {
    // console.log(props)
    const{name}=props
  return (
    <>
      <div style={{height:"200px",width:"200px",backgroundColor:"white"}}>
         {name}
         <p></p>
         
      </div>
    </>
  )
}

export default Card
