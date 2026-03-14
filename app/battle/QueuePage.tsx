import Section from "@/components/Section";
import { ActivePlayerCountsData } from "@/convex/battle/types";
import { BattleMode } from "@/core/types";
import { capitalize } from "@/utils/string";
import { BlinkBlur } from 'react-loading-indicators';

interface Props {
  onCancelQueue: Function;
  mode: BattleMode;
  activePlayerCounts: ActivePlayerCountsData;
}

const BattleQueuePage = ({ onCancelQueue, mode, activePlayerCounts }: Props) => {
    const activePlayerCount = (mode == 'survival' 
        ? activePlayerCounts.survival 
        : activePlayerCounts.quickfire);

    const otherActivePlayers = Math.max(0, activePlayerCount - 1)
    
    return (
        <div className="min-h-dvh flex justify-center items-center">
            <Section className="flex flex-col justify-center items-center">
                <div className={`bg-surface text-onsurface rounded-3xl items-center flex flex-col gap-4 py-15 sm:py-20 px-10 sm:px-15 w-full`}>
                    <h1 className="p-0 text-center text-3xl font-black">{mode.toUpperCase()}</h1>
                    
                    <div className="text-center">
                        <h2 className="text-center text-onsurface-2">Waiting for opponents...</h2>
                        <p className="text-onbg-2 text-lg">Currently {otherActivePlayers} other active players</p>
                    </div>

                    <div className="py-5">
                        <BlinkBlur color="#32cd32" size="small" text="" textColor=""  />
                    </div>

                    <button 
                        onClick={() => onCancelQueue()} 
                        className="btn btn-secondary px-10"
                    >
                        Cancel
                    </button>
                </div>
            </Section>
        </div>
    );
}

export default BattleQueuePage;
