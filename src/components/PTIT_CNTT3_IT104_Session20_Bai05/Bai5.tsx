import React, { useEffect, useState } from 'react'

export default function Bai5() {
    const [count,setCount] = useState(0)

    useEffect(() =>{
         const intervalId = setInterval (() => {
            setCount((prevCount) => prevCount + 1)
         },1000)
           
        return () => clearInterval(intervalId)
    },[])
  return (
    <div>
       <h2>Bộ đếm: {count}</h2>
    </div>
  )
}
