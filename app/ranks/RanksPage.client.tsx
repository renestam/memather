'use client';

import Section from "@/components/Section";
import { LeaderboardPlayer } from "@/services/leaderboard";
import { cn } from "@/utils/className";
import { capitalize, plural } from "@/utils/string";

const RanksPageClient = ({ players }: { players: LeaderboardPlayer[] }) => {
    return (
        <Section className="w-full">
            <h1 className="text-center">Leaderboard ranks</h1>
            
            <div className="w-full flex flex-wrap gap-3 justify-center">
                {players.map((p, idx) => (
                <div key={idx} className={cn(
                    "card card-primary cursor-pointer relative", p.isCurrentUser && "border-accent border-3"
                )}> 
                    <div className={cn(
                        "absolute -left-2.5 -top-2.5 bg-secondary rounded-full size-6.5",
                        "flex justify-center items-center font-bold text-base text-onsecondary",
                        p.isCurrentUser && "bg-accent-dark"
                    )}>
                        {idx + 1}
                    </div>
                    
                    <div className={cn(
                        "text-2xl font-medium w-full pb-1.5",
                        p.isCurrentUser && 'text-accent font-bold',
                    )}>
                        {capitalize(p.username)}
                    </div>
                    <ul className="text-xl flex flex-col gap-1">
                        <li>{`${p.battlesPlayed} ${plural('battle', p.battlesPlayed !== 1)} played, ${p.winCount} ${plural('win', p.winCount !== 1)}`}</li>
                        <li>{`${p.exercisesAnswered} ${plural('exercise', p.exercisesAnswered !== 1)} answered`}</li>
                        <li>{`${p.completedLessons} ${plural('lesson', p.completedLessons !== 1)} completed`}</li>
                        <li>{`${Math.ceil(p.accuracy)}% accuracy`}</li>
                    </ul>
                </div>
                ))}
            </div>
        </Section>
    );
};

export default RanksPageClient;
