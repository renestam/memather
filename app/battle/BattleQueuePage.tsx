import Section from "@/components/Section";
import { capitalize } from "@/utils/string";
import { BlinkBlur } from 'react-loading-indicators';

const BattleQueuePage = ({ onCancelQueue, mode }: { onCancelQueue: Function, mode: string}) => {
    return (
        <div className="min-h-dvh flex justify-center items-center">
            <Section className="flex flex-col justify-center items-center">
                <div className={`bg-surface text-onsurface rounded-2xl sm:rounded-3xl items-center flex flex-col gap-4 py-10 sm:py-20 px-10 sm:px-15 w-full`}>
                    <h1 className="p-0 text-center font-semibold">{capitalize(mode)}</h1>
                    <h2 className="text-center">Waiting for opponents...</h2>
                    <div className="py-5">
                        <BlinkBlur color="#32cd32" size="small" text="" textColor=""  />
                    </div>
                    <button 
                        onClick={() => onCancelQueue()} 
                        className="btn btn-secondary"
                    >
                        Cancel
                    </button>
                </div>
            </Section>
        </div>
    );
}

export default BattleQueuePage;
