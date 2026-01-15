import Question from "@/components/Question";
import Section from "@/components/Section";

const TutorialPage = () => {
  return (
      <div className="h-auto bg-accent min-h-dvh flex flex-col items-center justify-center">
        <Section>
          <Question />
        </Section>
      </div>
  )
}

export default TutorialPage;
