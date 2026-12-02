import React from "react";
import Image from "next/image";

//TYPO
import { H2, P } from "../../typography";

//ASSETS
import BaumFull from "../../../assets/baumFull.svg";

const Step3 = () => {
    return (
        <>
            <H2>Kleiner Beitrag – große Wirkung</H2>
            <div className="mb-6 xl:mb-8"></div>

            <Image
                src={BaumFull}
                alt=""
                layout="responsive" // Choose "responsive" or "fixed"
                objectFit="contain" // Choose "cover", "contain", etc.
                className="w-[60%] sm:w-[100%] md:max-w-[50%]"
            />
            <div className="mb-4 xl:mb-8"></div>

            <P>
                Werden Sie Teil unserer besonderen Spendenaktion: Mit jeder Spende haben Sie die Möglichkeit, sich auf
                unserem Spendenweihnachtsbaum zu verewigen. Hinterlegen Sie Ihre Daten bei einer symbolischen Kugel oder
                spenden Sie einfach anonym.
            </P>
            <div className="mb-4"></div>
            <P>
                <strong>
                    {" "}
                    Jede Spende geht direkt an das Familienzentrum Monikahaus, das vom Sozialdienst katholischer Frauen
                    e.V., Ortsverein Frankfurt, getragen wird.
                </strong>{" "}
                <br />
                Damit unterstützen Sie unsere Arbeit und schenken unseren Kindern und Jugendlichen mehr Teilhabe am
                gesellschaftlichen Leben und damit eine bessere Zukunft.
            </P>
            <div className="mb-4"></div>
            <P klasse="font-bold">Machen Sie mit! Jeder Beitrag zählt! </P>
        </>
    );
};

export default Step3;
