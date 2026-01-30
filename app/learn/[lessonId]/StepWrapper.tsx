import React, { ReactNode } from 'react'

type Props = {
  children: ReactNode;
  currentStep: number;
}

const StepWrapper = ({ children, currentStep }: Props) => {
  return (
    <div>
      {React.Children.toArray(children)
        .filter(
          (child) =>
            React.isValidElement(child) &&
            child.type !== React.Fragment // ignore empty fragments or components with no type
        )
        .map((child, index) => (
          <div
            key={index}
            className={
              index === currentStep ? '' : 'hidden'
            }
          >
            {child}
          </div>
        ))
      }
    </div>
  );
};

export default StepWrapper;
