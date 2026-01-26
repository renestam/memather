type ConceptStepProps = {
    index: number;
    text: string[];
}

const ConceptStep = ({ text }: ConceptStepProps) => {
    return (
        <div className="bg-surface-2 px-5 py-3">
            {text}
        </div>
    );
}

export default ConceptStep;
