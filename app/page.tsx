"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="bg-[url('/back.svg')] min-h-screen bg-cover bg-center bg-no-repeat p-8 flex flex-col justify-between">

      <div className="container mx-auto flex flex-row justify-between items-center pb-3 border-b border-[#E8DFC7] text-[#F1E8D2]">
        <div className="flex flex-row font-golos gap-[14px]">
          <p className="text-xs font-bold">Твоя <br/> территория</p>
          <Image src="/line.svg" alt="line" width={1} height={23}/>
          <p className="text-2xl font-roboto-condensed font-black">26 КАДР</p>
        </div>
        <div className="relative">
        <button onClick={() => setMenuOpen(!menuOpen)} className="flex flex-row items-center gap-3">
          <p className="font-medium text-xs">Маршрут</p>
          <Image src="/arrow.svg" alt="arrow" width={16} height={16} className="transition-transform duration-300"/>
        </button>
        {menuOpen && (
          <div className="absolute right-0 mt-4 min-w-[200px] bg-[#071C24] p-4 flex flex-col gap-4">
          <Link href="/map" onClick={() => setMenuOpen(false)} className="font-golos text-sm text-[#F1E8D2] hover:opacity-60">Карта прогулки</Link>
          <Link href="/foundation" onClick={() => setMenuOpen(false)} className="font-golos text-sm text-[#F1E8D2] hover:opacity-60">Как появился парк</Link>
          </div>
          )}
        </div>
      </div>

      <div className="container mx-auto">
        <div className="flex flex-row gap-3">
          <Image src="/line_or.svg" alt="line" width={32} height={1}/>
          <p className="font-medium font-xs">Пеший аудиогид · Хамовники</p>
        </div>
        <div>
          <p className="font-pt-serif text-[#E6B367] text-[50px]">Гуляем по парку</p>
          <p className="font-roboto-condensed font-black text-[136px] -mt-14">Усадьбы</p>
          <p className="font-roboto-condensed font-black text-[136px] -mt-14">Трубецких</p>
        </div>
        <p className="font-golos text-base">Услышьте истории парка «Усадьба Трубецких» — от <br/> старого дома до мостов над прудом.</p>
      </div>

    </div>
  );
}
