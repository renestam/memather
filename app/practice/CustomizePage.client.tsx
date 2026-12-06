'use client';

import { useRouter } from "next/navigation";
import { useState } from "react";
import { generateRandomPractice } from "@/lib/randomPractice";

import Navbar from "@/components/Navbar";
import Section from "@/components/Section";
import Card from "@/components/Card";
import Footer from "@/components/Footer";
import NotSignedInCard from "@/components/NotSignedInCard";
import { Operator, operatorLabels } from "@/core/operator";
import { ExerciseParam } from "./params";

interface InputFieldProps {
    title: string;
    placeholder: string;
    value: string;
    onChange: (value: string) => void;
}

const InputField = ({ title, placeholder, value, onChange }: InputFieldProps) => {
    return (
        <div className="">
            <label className="block text-md pb-1 pl-0.5 sm:pl-1 text-lg">{title}</label>
            <input
                type="number"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="card card-muted px-3 py-2 w-full min-h-15 text-2xl font-semibold placeholder:text-lg"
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
        const random = generateRandomPractice();

        setMinValue(random.min);
        setMaxValue(random.max);
        setExerciseCountValue(random.count);
        setChosenOperator(random.operator);
    }

    return <div className="min-h-dvh flex flex-col justify-between">
        <div className="hidden">Customize your mental math practice with MeMather! Choose from different modes and settings and get right into practicing. All progress is saved on your profile.</div>
        <Navbar />
        <Section>
            <h1 className="pl-3.5 md:pl-1">Customized practice</h1>
            
            <NotSignedInCard className="mb-6" />

            <div className="flex flex-col lg:flex-row gap-4 sm:gap-5 w-full items-stretch lg:items-start">

                {/* OPERATORS */}
                <Card title="Operations">
                    <div className="grid grid-cols-1 min-[17rem]:grid-cols-2 min-[22rem]:grid-cols-3 lg:grid-cols-2 gap-2">
                        {Object.values(Operator).map((operator, idx) => (
                            <button 
                                key={idx}
                                onClick={() => setChosenOperator(operator)} 
                                className={`card btn py-0 min-h-15 ${operator === chosenOperator ? 'card-primary bg-primary' : 'card-muted'}`}
                            >
                                <div 
                                    className={`${[Operator.SQU, Operator.CUB].includes(operator) ? 'text-2xl pb-1!' : 'text-4xl'} text-center pb-2.5 text-onmuted break-all`}>
                                    {operatorLabels[operator]}
                                </div>
                            </button>
                        ))}
                    </div>
                </Card>
                
                {/* SETTINGS */}
                <Card title="Settings">
                    <div className="grid grid-cols-1 min-[25rem]:grid-cols-3 lg:grid-cols-2 gap-x-2 gap-y-3">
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
                        <div className="lg:col-span-2">
                            <InputField 
                                title="Exercises" 
                                placeholder="Number of exercises..." 
                                value={exerciseCountValue} 
                                onChange={(v) => setExerciseCountValue(v)} 
                            />
                        </div>
                    </div>
                </Card>
                
                {/* BUTTONS */}
                <Card title="Actions">
                    <div className="flex flex-col sm:flex-row lg:flex-col h-full w-full justify-start items-start content-between gap-2.5">
                        <button onClick={shuffleOptions} className="btn btn-secondary w-full">
                            Shuffle Options
                        </button>
                        <button onClick={startPractice} className="btn btn-primary w-full">
                            Start Practice!
                        </button>
                    </div>
                </Card>

            </div>
        </Section>

        <Footer />
    </div>;
};

export default CustomizePage;
