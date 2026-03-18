'use client';

import NotSignedInCard from "@/components/NotSignedInCard";
import { LeaderboardData } from "@/services/leaderboard";
import { cn } from "@/utils/className";
import { capitalize } from "@/utils/string";

const RanksPageClient = ({ players }: { players: LeaderboardData }) => {
    return (
        <div className="w-full text-center flex justify-center">
            <NotSignedInCard />
            
            <div className="w-full flex flex-wrap gap-3 justify-center">
                {players.map((p, idx) => (
                <div key={idx} className="card card-primary cursor-pointer relative"> 
                    
                    {/* Adjusted positioning for a cleaner corner look */}
                    <div className={cn(
                        "absolute -left-2.5 -top-2.5 bg-secondary rounded-full size-6.5",
                        "flex justify-center items-center font-bold text-base text-onsecondary"
                    )}>
                        {idx + 1}
                    </div>
                    
                    <div className="text-2xl font-medium">{capitalize(p.username)}</div>
                    <div className="text-xl">
                    {p.winCount} {p.winCount === 1 ? 'win' : 'wins'}
                    </div>
                </div>
                ))}
            </div>
        </div>
    );
};

export default RanksPageClient;
