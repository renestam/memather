'use client';

import { cn } from "@/utils/className";
import { forwardRef, useImperativeHandle, useState, ForwardedRef } from "react";

enum ButtonType {
    NUMBER = 'number',
    DELETE = 'delete',
    CLEAR = 'clear',
    HINT = 'hint',
    SUBMIT = 'submit',
    EMPTY = 'empty',
}

interface Button { type: ButtonType, label: string, value?: string }

const numpadButtons: Button[] = [
    { type: ButtonType.NUMBER, label: '7' },
    { type: ButtonType.NUMBER, label: '8' },
    { type: ButtonType.NUMBER, label: '9' },
    { type: ButtonType.DELETE, label: '⬅️'  },

    { type: ButtonType.NUMBER, label: '4' },
    { type: ButtonType.NUMBER, label: '5' },
    { type: ButtonType.NUMBER, label: '6' },
    { type: ButtonType.CLEAR, label: '🗑️' },

    { type: ButtonType.NUMBER, label: '1' },
    { type: ButtonType.NUMBER, label: '2' },
    { type: ButtonType.NUMBER, label: '3' },
    // { type: ButtonType.HINT, label: '💡' },
    { type: ButtonType.SUBMIT, label: '✅' },

    { type: ButtonType.NUMBER, label: '0' },
    { type: ButtonType.NUMBER, label: ',' },
    { type: ButtonType.NUMBER, label: '–', value: '-' },
];

interface Props {
    onSubmit?: (value: string) => void;
    onHint?: () => void;
    showError: boolean;
}

export interface NumpadHandle {
    clear: () => void;
    getValue: () => string;
};

const Numpad = forwardRef((props: Props, ref: ForwardedRef<NumpadHandle>) => {
    const { onSubmit, onHint, showError } = props;

    const [answer, setAnswer] = useState("");

    // expose methods to parent
    useImperativeHandle(ref, () => ({
        clear: () => setAnswer(""),
        getValue: () => answer,
    }));

    const handleButtonClick = (button: Button) => {
        switch (button.type) {
            case ButtonType.DELETE:
                setAnswer(prev => prev.slice(0, -1));
                break;
            case ButtonType.CLEAR:
                setAnswer("");
                break;
            case ButtonType.HINT:
                onHint?.();
                break;
            case ButtonType.SUBMIT:
                submit();
                break;
            case ButtonType.NUMBER:
                setAnswer(prev => prev + (button.value ?? button.label));
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value.replace(/[^0-9,.]/g, "");
        setAnswer(value);
    };

    const submit = () => {
        if (!answer) return; 
        onSubmit?.(answer);
    };

    const getButtonClass = (button: Button) => {
        let className = 'select-none rounded-2xl content-center items-center transition active:bg-muted-3 disabled:cursor-default hover:bg-muted ';
        if (button.type === ButtonType.EMPTY) className += 'bg-muted-3 inactive ';
        else className += 'disabled:bg-muted-2 cursor-pointer ';

        if (button.type === ButtonType.NUMBER && button.label === '0') className += 'aspect-square ';
        else className += 'aspect-square ';

        if (button.type === ButtonType.SUBMIT) className += 'bg-muted ';
        else className += 'bg-muted-2 ';

        if (button.type === ButtonType.SUBMIT) className += 'row-span-2 aspect-auto! ';

        return className;
    };

    const getInputClass = () => {
        let className = `w-full border-4 border-primary bg-muted text-4xl placeholder:font-semibold placeholder:text-2xl 
            text-onprimary font-bold rounded-2xl aspect-4/1 pl-4 focus:outline-none focus:border-primary `;
        if (showError) className += '!bg-error-2 !border-error';
        return className;
    };

    return (
        <div className="max-w-sm w-full flex flex-col gap-3">
            <div className="text-onaccent grid grid-cols-4 gap-2">
                <form
                    onSubmit={(e) => {
                        e.preventDefault(); // prevents page reload
                        submit();
                    }}
                    className="col-span-4"
                    > 
                    <input
                        type="text"
                        value={answer}
                        onChange={handleInputChange}
                        placeholder="Enter your answer..."
                        className={getInputClass()}
                        inputMode="numeric"
                    />
                </form>
                {numpadButtons.map((button, idx) => (
                    <button
                        type="button"
                        key={idx}
                        className={getButtonClass(button)}
                        onClick={() => handleButtonClick(button)}
                        disabled={
                            button.type == ButtonType.EMPTY || 
                            (button.type == ButtonType.SUBMIT && !answer.length) ||
                            (button.type == ButtonType.HINT && true)
                        }
                    >
                        <div className={cn(
                            "text-center text-xl min-[15rem]:text-2xl min-[20rem]:text-3xl sm:text-4xl", 
                            "text-onprimary font-bold"
                        )}>
                            {button.label}
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
});

Numpad.displayName = "Numpad";

export default Numpad;
