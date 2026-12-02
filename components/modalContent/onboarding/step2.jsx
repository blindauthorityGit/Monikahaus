import React from "react";
//TYPO
import { H2, P } from "../../typography";

//ASSETS
import AsianGirl from "../../../assets/kidsNew.svg";

const Step2 = () => {
    return (
        <>
            <H2>Kleiner Beitrag – große Wirkung</H2>
            <div className="mb-6 xl:mb-8"></div>

            <img src={AsianGirl.src} alt="" />
            <div className="mb-4 xl:mb-8"></div>

            <P>
                Lassen Sie die Wünsche unserer Kinder und Jugendlichen wahr werden, indem Sie eine Spende Ihrer Wahl
                tätigen und damit eine symbolische Kugel für unseren Weihnachtsbaum erwerben. <br></br>
                <br></br> Mit Ihrer Spende finanzieren wir große und kleine Wünsche unserer Kinder und Jugendlichen wie
                beispielsweise
                <strong>
                    {" "}
                    Schwimmkurse und Selbstverteidigungskurse, Fußball und Tanz AG, Ausflüge in den Kletterwald, in den
                    Freizeitpark, ins Kino etc., Ferienfreizeiten sowie die Anschaffung von Spielsachen und Spielgeräten
                    für den Außenbereich.
                </strong>
            </P>
        </>
    );
};

export default Step2;
