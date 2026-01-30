'use client';

import Navbar from "@/components/Navbar";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ExerciseParam, Operator, operatorLabels } from "./config";
import Section from "@/components/Section";
import Card from "@/components/Card";
import Footer from "@/components/Footer";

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
                className="bg-muted border-primary border-2 px-5 py-2 w-full rounded-xl min-h-15 text-2xl text-onmuted font-semibold placeholder:text-lg"
                inputMode="numeric"
            />
        </div>
    );
};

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

    const shuffleOptions = () => {
        const randomMin = Math.floor(Math.random() * 50) + 1;
        const randomMax = Math.floor(Math.random() * 50) + randomMin + 1;
        const randomCount = Math.floor(Math.random() * 30) + 5;
        const randomOperator = Object.values(Operator)[Math.floor(Math.random() * Object.values(Operator).length)];

        setMinValue(randomMin.toString());
        setMaxValue(randomMax.toString());
        setExerciseCountValue(randomCount.toString());
        setChosenOperator(randomOperator);
    }

    return <div className="min-h-dvh flex flex-col justify-between">
        <Navbar />

        <Section>
            <h1 className="pl-3.5 md:pl-1 pb-4 sm:pb-6">Custom Practice</h1>

            <div className="flex flex-col lg:flex-row gap-4 sm:gap-5 w-full items-stretch">
                {/* Operator */}
                <Card title="Focus">
                    <div className="grid grid-cols-3 sm:grid-cols-3 gap-2.5 pt-4">
                        {Object.values(Operator).map((operator, idx) => (
                            <button 
                                key={idx}
                                onClick={() => setChosenOperator(operator)} 
                                className={`${operator === chosenOperator ? 'bg-primary' : 'bg-muted border-primary border-2'} btn py-0 min-h-15 rounded-xl`}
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
                <Card title="Config">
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

            <div className="flex w-full justify-center mt-5 sm:mt-8 gap-3 sm:gap-5">
                <button onClick={shuffleOptions} className="btn btn-secondary w-full">
                    Shuffle Options
                </button>
                <button onClick={startPractice} className="btn btn-primary w-full">
                    Start Practice!
                </button>
            </div>

        </Section>

        <Footer />
    </div>;
};

export default CustomizePage;
