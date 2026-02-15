'use client';

import { useRouter } from "next/navigation";
import { cn } from "@/utils/className";
import { BattleMode } from "@/core/types";

import Card from "@/components/Card";
import Link from "next/link";
import { Operator, operatorLabels } from "@/core/operator";

type Props = {
  nextLessonId: string | null
  nextLessonText: string | null
  isAuthenticated: boolean
};

const practiceLinks = [
  { operator: Operator.MUL, path: '/practice?a=c&b=2&c=20', textClass: 'text-4xl' },
  { operator: Operator.DIV, path: '/practice?a=d&b=2&c=20', textClass: 'text-4xl' },
  { operator: Operator.ADD, path: '/practice?a=a&b=10&c=90', textClass: 'text-4xl' },
  { operator: Operator.SUB, path: '/practice?a=d&b=2&c=10', textClass: 'text-4xl' },
  { operator: Operator.SQU, path: '/practice?a=e&b=5&c=30', textClass: 'text-3xl' },
];

const HomePageClient = ({ nextLessonId, nextLessonText, isAuthenticated }: Props) => {
  const router = useRouter();

  const onStartNextStep = () => {
    router.push(`/lesson/${nextLessonId}`);
  };

  const onStartBattle = (mode: BattleMode) => {
    if (!isAuthenticated) return router.push('/battle');
    router.push(`/battle?mode=${mode}`);
  };

  const onStartPractice = (path: string) => {
    router.push(path);
  };

  return (
    <div className='w-full flex flex-col items-start md:grid md:grid-cols-3 gap-5'>
      
      {/* learn */}
      <Card 
        title="Learn 📝" 
        description="Learn how to quickly do real-world calculations, going from the basics, all the way to the top."
      >
        <div className={cn(
          "grid grid-cols-1 md:grid-cols-1 gap-2.5",
          nextLessonId ? "min-[24rem]:grid-cols-2" : "min-[24rem]:grid-cols-1",
        )}>
          <Link href="/learn" className="card card-primary">
            <h3 className="text-xl text-center text-onmuted">All Courses</h3>
            <p className="text-center text-onmuted">An overview of all operators and difficulties.</p>
          </Link>
          {nextLessonId && 
            <button onClick={onStartNextStep} className="card card-primary">
                <h3 className="text-xl text-center text-onmuted ">Next Lesson</h3>
                <p className="text-center text-onmuted">{nextLessonText}</p>
            </button>
          }
        </div>
      </Card>
        
      {/* practice */}
      <Card 
        title="Practice 🏋️"
        description="Sharpen those skills of yours by practicing different methods and scenarios."
      >
        <div className="grid grid-cols-2 gap-2.5">
          {practiceLinks.map((link, idx) => 
            <button 
              key={idx} 
              onClick={() => onStartPractice(link.path)} 
              className="card card-primary px-3 py-1"
            >
              <div className={`${link.textClass || 'text-4xl'} text-center pb-1.5 text-onmuted break-all`}>
                {operatorLabels[link.operator]}
              </div>
            </button>
          )}
          <Link href="/practice" className="card card-primary px-3 py-1">
            <div className="text-xl font-semibold text-center pb-0.5 text-onmuted break-all">
              Custom
            </div>
          </Link>
        </div>
      </Card>
        
      {/* battle */}
      <Card 
        title="Battle ⚔️"
        description="Put your skills to the test by going head to head against real people around the globe."
      >
        <div className="grid grid-cols-1 min-[24rem]:grid-cols-2 md:grid-cols-1 gap-2.5">
          <button onClick={() => onStartBattle('survival')} className="card card-primary">
            <h3 className="text-xl text-onmuted ">Survival</h3>
            <p className="text-center text-onmuted">Most questions right in 2 minutes wins. 3 strikes and you&apos;re out.</p>
          </button>
          <button onClick={() => onStartBattle('quickfire')} className="card card-primary">
            <h3 className="text-xl text-onmuted">Quickfire</h3>
            <p className="text-center text-onmuted">First to answer gets a point. Best of 15 points is victorious.</p>
          </button>
        </div>
      </Card>

    </div>
  );
}

export default HomePageClient;
