import Image from "next/image";

export default function Foundation() {
    return(
        <div className="bg-[url('/foundation.svg')] min-h-screen bg-cover bg-center bg-no-repeat flex flex-col justify-end pb-8">
            <div className="container mx-auto flex flex-col gap-3">
                <div className="flex flex-row justify-between border-b border-[#D5DAC1]">
                    <div className="flex flex-col text-[#F5ECD8]">
                        <p className="font-roboto-condensed text-[95px] font-black">Как появился парк</p>
                        <p className="text-base">В 1683 году князь Василий Голицын получил землю в Хамовниках.<br/>
                        Позже она перешла к Юрию Трубецкому. Так здесь появилась<br/>
                        усадьба с большим садом и двумя прудами.</p>
                    </div>
                    <Image src="/media.svg" alt="line" width={350} height={147} className="mt-16"/>
                </div>
                <div className="flex flex-row justify-between">
                    <div className="flex flex-row gap-2">
                    <p>+</p>
                    <p>Читать историю</p>
                    </div>
                    <p className="text-end">Летняя аллея и цветники · общий вид <br/>парка</p>
                </div>
            </div>

        </div>
    );
}