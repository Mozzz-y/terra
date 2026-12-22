import Image from "next/image";
import Link from "next/link";

export default function Tsar() {
    return(

        <div className="bg-[url('/tsar.svg')] min-h-screen bg-cover bg-center bg-no-repeat flex flex-col justify-end pb-8">
            <div className="container mx-auto flex flex-col gap-3">
                <div className="flex flex-row justify-between border-b border-[#D5DAC1]">
                    <div className="flex flex-col text-[#F5ECD8]">
                        <p className="font-roboto-condensed text-[95px] font-black">Царь-гора и экотропа</p>
                        <p className="text-base">С этого холма дети катались ещё в XX веке. Рядом проходит экотропа <br/>
                        с аптекарским огородом и деревьями, посаженными в XIX веке.</p>
                    </div>
                    <Image src="/media.svg" alt="line" width={350} height={147} className="mt-16"/>
                </div>

                <div className="flex flex-row justify-between">
                    <div className="flex flex-row gap-2">
                    <p>+</p>
                    <p>Читать о месте</p>
                    </div>
                    <p className="text-end">Экотропа усадьбы, 2013</p>
                </div>

                <div className="flex flex-row justify-between ">
                    <Link href="/map" className="flex flex-row items-center gap-1">
                        <Image src="/map_emoji.svg" alt="mapEmoji" width={16} height={16} className=""/>
                        <p>К карте</p>
                    </Link>
                    <Image src="/pin4.svg" alt="pin1" width={286} height={44} className=""/>
                    <Link href="/love" className="flex flex-row items-center gap-2">
                        <p>04/11</p>
                        <p>Далее</p>
                        <Image src="/arrow.svg" alt="arrow" width={16} height={16} className="rotate-270"/>
                    </Link>
                </div>

            </div>
        </div>
    );
}