import Image from "next/image";
import Link from "next/link";

export default function MapPage() {
    return(
        <div className="bg-[#101915] min-h-screen bg-cover bg-center bg-no-repeat flex flex-col items-center gap-3">
            <div className="container mx-auto flex flex-row justify-between items-end">
                <div className="flex flex-col">
                    <p className="text-[77px] font-roboto-condensed font-black">Карта прогулки</p>
                    <p className="font-golos text-[13px] ">Выбирите остановку на схеме парка</p>
                </div>
                <div className="flex flex-row font-golos text-[13px] border border-[#C5D0BA] p-1">
                    <p className="bg-[#E6B367] px-4 py-2 text-[#191C13]">Карта</p>
                    <p className="bg-[#101915] px-4 py-2 text-[#D2DACC]">Список</p>
                </div>
            </div>
            <div className="relative w-full max-w-[1240px]">
            <Image src="/map.svg" alt="map" width={1240} height={312} className="w-full h-auto"/>
            <Link href="/gospodsky_dom" className="absolute left-[22%] top-[21%] border rounded-full p-2 text-golos text-[11px] bg-[#17241B]">01</Link>
            <Link href="/barn" className="absolute left-[68%] top-[36%] border rounded-full p-2 text-golos text-[11px] bg-[#17241B]">02</Link>
            <Link href="/war" className="absolute left-[83%] top-[25%] border rounded-full p-2 text-golos text-[11px] bg-[#17241B]">03</Link>
            <Link href="/tsar" className="absolute left-[90%] top-[44%] border rounded-full p-2 text-golos text-[11px] bg-[#17241B]">04</Link>
            <Link href="/love" className="absolute left-[79%] top-[76%] border rounded-full p-2 text-golos text-[11px] bg-[#17241B]">05</Link>
            <Link href="/dogs" className="absolute left-[45%] top-[50%] border rounded-full p-2 text-golos text-[11px] bg-[#17241B]">06</Link>
            <Link href="/your" className="absolute left-[64%] top-[77%] border rounded-full p-2 text-golos text-[11px] bg-[#17241B]">07</Link>
            <Link href="/org" className="absolute left-[68%] top-[59%] border rounded-full p-2 text-golos text-[11px] bg-[#17241B]">08</Link>
            <Link href="/corner" className="absolute left-[54%] top-[66%] border rounded-full p-2 text-golos text-[11px] bg-[#17241B]">09</Link>
            <Link href="/reb" className="absolute left-[9%] top-[68%] border rounded-full p-2 text-golos text-[11px] bg-[#17241B]">10</Link>
            <Link href="/cafe" className="absolute left-[92%] top-[89%] border rounded-full p-2 text-golos text-[11px] bg-[#17241B]">11</Link>
</div>
        </div>
    );
}