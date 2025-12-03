import { useState } from "react"

function App() {
  const[count,setCount]=useState(0)
  const setColor=count>0?"green":(count<0?"red":"black")
  
  return (
    <>
    <div className="text-5xl text-center text-blue-600">Count Your Number</div>
    <div className="text-center text-8xl" style={{color:setColor}}>{count}</div>
    <div className="text-center">
    <button className="bg-blue-400 rounded-2xl w-24 mr-2 " onClick={()=>{setCount(count+1)}}>Increase</button>
    <button className="bg-blue-400 rounded-2xl  w-24 mr-2" onClick={()=>{setCount(0)}}>Rest</button>
    <button className="bg-blue-400 rounded-2xl  w-24" onClick={()=>{setCount(count-1)}}>Decrease</button>
    </div>
    </>
  )
}

export default App
