import React, { useEffect } from 'react'
// import { useEffect } from 'react';
import { useState } from 'react';
const api = 'https://dummyjson.com/products';

const Dummy = () => {
    const [productData, setProductData] = useState([]);

    useEffect(()=>{
         fetch(api)
        .then((res) =>{
            return res.json();
        }).then((d)=>{
            console.log(d.products)
            setProductData(d.products);
        })
    },[])

  return (
    <div>  

        {
            productData.length >0? (
                 productData.map((item)=> <h1>{item.title}</h1>
            )):(
                <h1>loading....</h1>
            )
        }
    </div>
  )
}

export default Dummy