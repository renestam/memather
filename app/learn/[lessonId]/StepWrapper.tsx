import React, { ReactNode } from 'react'

type Props = {
  children: ReactNode
  currentStep: number
}

const StepWrapper = ({ children, currentStep }: Props) => {
  return (
    <div className="p-10 flex flex-col gap-2">
      {React.Children.toArray(children)
        .filter(
          (child) =>
            React.isValidElement(child) &&
            // ignore empty fragments or components with no type
            child.type !== React.Fragment
        )
        .map((child, index) => (
          <div
            key={index}
            className={`p-4 rounded transition-colors ${
              index === currentStep ? '' : 'hidden'
            }`}
          >
            {child}
          </div>
        ))
      }
    </div>
  );
}

export default StepWrapper
