import Numpad from "./Numpad";

const Question = () => {


    return (
        <div>
            <div className="flex flex-col justify-center items max-w-lg">
                <div className='bg-primary flex justify-center items-center px-10 py-5 text-4xl font-bold'>1 + 2</div>
                <Numpad />
            </div>
        </div>
    );
};

export default Question;
