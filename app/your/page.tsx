import Image from "next/image";
import Link from "next/link";

export default function Your() {
    return(

        <div className="bg-[url('/foundation.svg')] min-h-screen bg-cover bg-center bg-no-repeat flex flex-col justify-end pb-8">
            <div className="container mx-auto flex flex-col gap-3">
                <div className="flex flex-row justify-between border-b border-[#D5DAC1]">
                    <div className="flex flex-col text-[#F5ECD8]">
                        <p className="font-roboto-condensed text-[95px] font-black">Твоя территория</p>
                        <p className="text-base">В деревянном Восьмерике проходят выставки и мастер-классы. На <br/>
                        занятиях рисуют, изучают естественные науки и пробуют себя в ИТ.</p>
                    </div>
                    <Image src="/media.svg" alt="line" width={350} height={147} className="mt-16"/>
                </div>

                <div className="flex flex-row justify-between">
                    <div className="flex flex-row gap-2">
                    <p>+</p>
                    <p>Читать о месте</p>
                    </div>
                    <p className="text-end">Летняя аллея и цветники · общий вид <br/>
                    парка</p>
                </div>

                <div className="flex flex-row justify-between ">
                    <Link href="/map" className="flex flex-row items-center gap-1">
                        <Image src="/map_emoji.svg" alt="mapEmoji" width={16} height={16} className=""/>
                        <p>К карте</p>
                    </Link>
                    <Image src="/pin7.svg" alt="pin1" width={286} height={44} className=""/>
                    <Link href="/org" className="flex flex-row items-center gap-2">
                        <p>07/11</p>
                        <p>Далее</p>
                        <Image src="/arrow.svg" alt="arrow" width={16} height={16} className="rotate-270"/>
                    </Link>
                </div>

            </div>
        </div>
    );
}