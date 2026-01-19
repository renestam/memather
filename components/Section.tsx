type SectionProps = {
  className?: string;
  children: React.ReactNode;
};

const Section = ({ className = "", children }: SectionProps) => {
  return (
    <section className="flex justify-center px-4 py-6 sm:px-10 sm:py-12">
      <div className="max-w-5xl w-full">
        <div className={className}>
          {children}
        </div>
      </div>
    </section>
  );
};

export default Section;
