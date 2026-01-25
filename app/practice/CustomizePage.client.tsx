'use client';

import Navbar from "@/components/Navbar";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ExerciseParam, Operator, operatorLabels } from "./config";
import Section from "@/components/Section";
import Card from "@/components/Card";

interface InputFieldProps {
    title: string;
    placeholder: string;
    value: string;
    onChange: (value: string) => void;
}

const InputField = ({ title, placeholder, value, onChange }: InputFieldProps) => {
    return (
        <div className="">
            <label className="block text-md pb-2 pl-0.5 sm:pl-1 text-lg">{title}</label>
            <input
                type="number"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="bg-muted-2 px-5 py-2 w-full rounded-xl min-h-15 text-2xl text-onmuted font-semibold placeholder:text-lg"
                inputMode="numeric"
            />
        </div>
    );
}

const CustomizePage = () => {
    const router = useRouter();

    const [chosenOperator, setChosenOperator] = useState(Operator.ADD);

    const [minValue, setMinValue] = useState('1');
    const [maxValue, setMaxValue] = useState('10');
    const [exerciseCountValue, setExerciseCountValue] = useState('10');

    const startPractice = () => {
        const params = new URLSearchParams({
            [ExerciseParam.OPERATOR]: chosenOperator,
            [ExerciseParam.MIN]: minValue,
            [ExerciseParam.MAX]: maxValue,
            [ExerciseParam.COUNT]: exerciseCountValue,
        })
        router.push(`/practice?${params.toString()}`);
    };

    return <>
        <Navbar />
        <div className="flex flex-col justify-center min-h-[calc(100dvh-15rem)]">
            <Section className="flex flex-col items-start">
                <h1 className="pl-3.5 md:pl-1">Customized Practice</h1>

                <div className="flex flex-col lg:flex-row gap-4 sm:gap-5 w-full items-stretch">
                    {/* Operator */}
                    <Card title="Operator">
                        <div className="grid grid-cols-3 sm:grid-cols-3 gap-2.5 pt-4">
                            {Object.values(Operator).map((operator, idx) => (
                                <button 
                                    key={idx}
                                    onClick={() => setChosenOperator(operator)} 
                                    className={`${operator === chosenOperator ? 'bg-primary' : 'bg-muted-2'} btn py-0 min-h-15 rounded-xl`}
                                >
                                    <div 
                                        className={`${[Operator.SQU, Operator.CUB].includes(operator) ? 'text-2xl pb-1!' : 'text-4xl'} text-center pb-2.5 text-onmuted break-all`}>
                                        {operatorLabels[operator]}
                                    </div>
                                </button>
                            ))}
                        </div>
                    </Card>
                    
                    {/* Other settings */}
                    <Card title="Settings">
                        {/* <h2 className="pb-3">Settings</h2> */}
                        <div className="flex flex-row gap-2.5 pt-4">
                            <InputField 
                                title="Min value" 
                                placeholder="Min value..." 
                                value={minValue} 
                                onChange={(v) => setMinValue(v)}
                            />
                            <InputField 
                                title="Max value" 
                                placeholder="Max value..." 
                                value={maxValue} 
                                onChange={(v) => setMaxValue(v)}
                            />
                            <InputField 
                                title="Exercises" 
                                placeholder="Number of exercises..." 
                                value={exerciseCountValue} 
                                onChange={(v) => setExerciseCountValue(v)} 
                            />
                        </div>
                    </Card>
                </div>

                <button onClick={startPractice} className="btn bg-muted min-h-15 mt-4 sm:mt-5 w-full sm:w-min min-w-60">
                    <div className="text-xl text-center pb-1.5 text-onmuted break-all">START PRACTICE!</div>
                </button>

            </Section>
        </div>
    </>;
};

export default CustomizePage;
