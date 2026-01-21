'use client';

import Navbar from "@/components/Navbar";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ExerciseParam, Operator, operatorLabels } from "./config";
import Section from "@/components/Section";

interface InputFieldProps {
    title: string;
    placeholder: string;
    value: string;
    onChange: (value: string) => void;
}

const InputField = ({ title, placeholder, value, onChange }: InputFieldProps) => {
    return <div>
        <label className="block text-md pb-2 pl-1">{title}</label>
        <input
            type="number"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="bg-muted-2 px-3 py-2 w-full rounded-xl min-h-15"
            inputMode="numeric"
        />
    </div>;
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
        <Section>
            <div className="max-w-5xl w-full flex flex-col items-start justify-between">
                <h1 className="pb-10">Custom practice</h1>

                <div className="flex flex-col gap-7">
                    {/* Operator */}
                    <div>
                        {/* <h2 className="pb-3">Operator</h2> */}
                        <label className="block text-md pb-2 pl-1">Operators</label>
                        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                            {Object.values(Operator).map((operator, idx) => (
                                <button 
                                    key={idx}
                                    onClick={() => setChosenOperator(operator)} 
                                    className={`${operator === chosenOperator ? 'bg-primary' : 'bg-muted-2'} btn min-h-15 rounded-xl`}
                                >
                                    <div 
                                        className={`${[Operator.SQU, Operator.CUB].includes(operator) ? 'text-2xl pb-1!' : 'text-4xl'} text-center pb-2.5 text-onsurface break-all`}>
                                        {operatorLabels[operator]}
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                    
                    {/* Other settings */}
                    <div>
                        {/* <h2 className="pb-3">Settings</h2> */}
                        <div className="flex flex-row gap-2.5">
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
                                title="Exercise count" 
                                placeholder="Number of exercises..." 
                                value={exerciseCountValue} 
                                onChange={(v) => setExerciseCountValue(v)} 
                            />
                        </div>
                    </div>

                    <button onClick={startPractice} className="btn bg-primary min-h-15 mt-3">
                        <div className="text-xl text-center pb-1.5 text-onsurface break-all">Start addition practice</div>
                    </button>
                </div>
            </div>

            {/* put numpad in middle on larger screens */}
            <div className="hidden sm:block"></div>

        </Section>
    </>;
};

export default CustomizePage;
