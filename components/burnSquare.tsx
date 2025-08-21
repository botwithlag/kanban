"use client"
import { act, useState } from "react"
import {FaFire} from "react-icons/fa"
import { FiTrash } from "react-icons/fi"
const BurnSquare=({setCards}:{
setCards:React.SetStateAction<any>
})=>{
   const [active,setActive]=useState<boolean>(false)
    return ( <div  className={`h-25 w-25 mt-5 py-10 shrink-0 rounded flex justify-center  items-center  ${ !active?"bg-neutral-500/10 border-neutral-900":"bg-red-700/20 border-red-700"}`}>
        {!active?< FiTrash className=""/>:<FaFire className="animate-bounce "/>}
   </div>)
  
}

export default BurnSquare