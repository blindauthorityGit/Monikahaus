import React from "react";
//TYPO
import { H2, P } from "../../typography";

import Logo from "../../../assets/logoFull.svg";
const Step1 = () => {
    return (
        <>
            <H2>Kleiner Beitrag – große Wirkung</H2>
            <div className="mb-6 xl:mb-8"></div>
            <h3>
                <strong> Unterstützen Sie das Familienzentrum Monikahaus</strong>
            </h3>
            <div className="mb-4 xl:mb-8"></div>

            <P>
                In unserem Familienzentrum Monikahaus in Frankfurt am Main bieten wir unter einem Dach vielfältige,
                integrierte und miteinander vernetzte Hilfen für Familien an. Ratsuchende erhalten so eine
                bedarfsorientierte und passgenaue Unterstützung. „Schritt für Schritt &mdash; Hand in Hand“ auf der
                Grundlage einer vertrauensvollen Beziehung begleiten wir Familien in ihrem Leben. Unser Angebot reicht
                von Schwangerschaftsberatung und Frühen Hilfen über Kita, stationäre Wohngruppen und teilstationäre
                Tagesgruppen für Kinder und Jugendliche bis hin zu Ambulanten Hilfen und zur Erweiterten Schulischen
                Betreuung.
            </P>
            <div className="mb-4"></div>
            <P klasse="font-semibold">
                Machen Sie mit bei unserer Spendenaktion und unterstützen Sie das Familienzentrum Monikahaus dabei,
                unseren Kindern und Jugendlichen eine bessere Perspektive zu bieten.{" "}
            </P>
            <div className="mb-4 lg:mb-12"></div>

            <img src={Logo.src} alt="" />
        </>
    );
};

export default Step1;
