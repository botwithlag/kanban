import DEFAULT_CARDS from "@/constants/cards";
import type { Cards } from "./columnCards";
import ColumnCards from "./columnCards";
import { useState } from "react";
import BurnSquare from "./burnSquare";
import cards from "@/constants/cards";

const Board=()=>{
    const [cards,setCards]=useState(DEFAULT_CARDS)
    return <div className="h-full w-full flex  overflow-x-hidden overflow-y-scroll justify-center gap-1.5  p-5">
    <ColumnCards title="TODO" column="todo" headingColor="text-neutral-100" cards={cards} setCards={setCards} ></ColumnCards>
    <ColumnCards title="Ongoing" column="transition" headingColor="text-neutral-100" cards={cards} setCards={setCards} ></ColumnCards>
    <ColumnCards title="Completed" column="completed" headingColor="text-neutral-100" cards={cards} setCards={setCards} ></ColumnCards>
    <ColumnCards title="Pending" column="backlog" headingColor="text-neutral-100" cards={cards} setCards={setCards} ></ColumnCards>
    <BurnSquare setCards={setCards}/>
    </div>
}

export default Board