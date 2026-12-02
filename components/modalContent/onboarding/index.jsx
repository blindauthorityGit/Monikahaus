import React, { useRef, useState } from "react";
import { MainButton } from "../../buttons";
import Step1 from "./step1";
import Step2 from "./step2";
import Step3 from "./step3";

const steps = [Step1, Step2, Step3];

const Index = ({ onClose }) => {
    const [currentStep, setCurrentStep] = useState(0);
    const scrollRef = useRef(null);
    const Step = steps[currentStep];
    const isLastStep = currentStep === steps.length - 1;

    const handleNextStep = () => {
        scrollRef.current.focus({ preventScroll: true });
        scrollRef.current.scrollTop = 0;
        setCurrentStep((step) => step + 1);
    };

    return (
        <div
            ref={scrollRef}
            tabIndex={-1}
            className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 lg:px-14 xl:px-20"
        >
            <div className="flex min-h-full flex-col pb-6">
                <div>
                    <Step />
                </div>
                <div className="mt-auto flex flex-col items-end gap-4 pt-6">
                    <MainButton
                        onClick={isLastStep ? onClose : handleNextStep}
                        klasse={isLastStep ? "border-2 bg-greenColor text-greenColor-50" : "border-2 text-darkText"}
                    >
                        {isLastStep ? "Los geht's!" : "Weiter"}
                    </MainButton>
                    <div className="font-semibold">
                        {currentStep + 1} / {steps.length}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Index;
