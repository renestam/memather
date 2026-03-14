'use client';

import TransitionContainer from "./TransitionContainer";

type SectionProps = {
  className?: string;
  transitionKey?: any;
  children: React.ReactNode;
};

const Section = ({ className = "", transitionKey, children }: SectionProps) => {
  return (
    <section className="flex justify-center px-4 py-6 sm:px-10 sm:py-12">
      <TransitionContainer keyName={transitionKey} className="max-w-5xl w-full">
          <div className={className}>
            {children}
          </div>
      </TransitionContainer>
    </section>
  );
};

export default Section;
