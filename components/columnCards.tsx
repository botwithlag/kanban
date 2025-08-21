"use client"
import { useState } from "react"

const ColumnCards=({title,column,headingColor,cards,setCards}:{
    title:string,
    column:string,
    headingColor:string,
    cards:any[]
    setCards:React.SetStateAction<any>
})=>{
    const [active,setActive]=useState("false")
    console.log(cards)
    const  filterCards=cards.filter((c)=>c.column===column)
  return (<div className="w-56 shrink-0 m-2">
   <div className="flex gap-1.5 p-2 ">
     <div className={`w-full text-sm ${headingColor}`}>{title}</div>
    <span className="rounded text-sm">{filterCards.length}</span>
  </div>
  <div className={`h-full w-full ${active?"bg-neutral-900":"bg-neutral-900"}`}>
    {filterCards.map((c)=>{
        return <Card key={c.id} {...c}></Card>
    })}
  </div>
   </div>)
}

const Card=({id,title,column}:{id:string,title:string,column:string})=>{
return <>
    <DropIndicator beforeid={String(id)} column={column}/>
     <div key={id}draggable="true" className="cursor-grab h-auto w-full border p-3 rounded border-neutral-700 bg-neutral-800 active:cursor-grabbing"> 
        <p className="text-[10px] ">{title}</p>
     </div>
</>
}
export interface Cards{
 id:number,
 title:string,
 column:string,
}

const DropIndicator=({beforeid,column}:{
    beforeid:string,
    column:string
})=>{
        return <div
        data-before={beforeid||"-1"} 
        data-column={column}
         className="w-full h-[3px] my-0.5   active:bg-violet-500 opacity-0">

        </div>
}
export default ColumnCards