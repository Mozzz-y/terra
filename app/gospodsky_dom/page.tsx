import Image from "next/image";
import Link from "next/link";

export default function GospodskyDom() {
    return(

        <div className="bg-[url('/dom.svg')] min-h-screen bg-cover bg-center bg-no-repeat flex flex-col justify-end pb-8">
            <div className="container mx-auto flex flex-col gap-3">
                <div className="flex flex-row justify-between border-b border-[#D5DAC1]">
                    <div className="flex flex-col text-[#F5ECD8]">
                        <p className="font-roboto-condensed text-[95px] font-black">Господский дом</p>
                        <p className="text-base">У входа с Усачёвой улицы стоял деревянный дом Трубецких. Его <br/>
                        терраса выходила в парк, а с бельведера на крыше были видны сад<br/>
                        и пруды.</p>
                    </div>
                    <Image src="/media.svg" alt="line" width={350} height={147} className="mt-16"/>
                </div>

                <div className="flex flex-row justify-between">
                    <div className="flex flex-row gap-2">
                    <p>+</p>
                    <p>Читать о месте</p>
                    </div>
                    <p className="text-end">Господский дом со стороны улицы <br/> Усачёва, 1997</p>
                </div>

                <div className="flex flex-row justify-between ">
                    <Link href="/map" className="flex flex-row items-center gap-1">
                        <Image src="/map_emoji.svg" alt="mapEmoji" width={16} height={16} className=""/>
                        <p>К карте</p>
                    </Link>
                    <Image src="/pin1.svg" alt="pin1" width={286} height={44} className=""/>
                    <Link href="/barn" className="flex flex-row items-center gap-2">
                        <p>01/11</p>
                        <p>Далее</p>
                        <Image src="/arrow.svg" alt="arrow" width={16} height={16} className="rotate-270"/>
                    </Link>
                </div>

            </div>
        </div>
    );
}