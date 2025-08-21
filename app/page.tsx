"use client"
import Image from "next/image";
import Board from "@/components/Board";
import cards from "@/constants/cards";
import ColumnCards from "@/components/columnCards";

export default function Home() {
  return (
    <div className="bg-neutral-900 h-screen w-full text-neutral-50">
      <Board>
      </Board>
    </div>
  );
}
