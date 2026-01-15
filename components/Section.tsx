type SectionProps = {
  className?: string;
  children: React.ReactNode;
};

const Section = ({ className = "", children }: SectionProps) => {
  return (
    <section className="flex justify-center p-4 lg:px-10 bg-bg">
      <div className="max-w-5xl w-full">
        <div className={className}>
          {children}
        </div>
      </div>
    </section>
  );
};

export default Section;
