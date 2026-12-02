import './index.css'

const StepsList = props => {
  const {stepsList, activeStepIndex} = props

  const renderStep = (eachStep, index) => {
    const {stepId, displayText} = eachStep
    const stepNumber = index + 1
    const isCompleted = index < activeStepIndex
    const isActive = index === activeStepIndex
    const circleClassName = isActive
      ? 'step-circle active-step-circle'
      : 'step-circle'
    const textClassName = isActive ? 'step-text active-step-text' : 'step-text'

    return (
      <li className="step-item" key={stepId}>
        {isCompleted ? (
          <img
            src="https://assets.ccbp.in/frontend/react-js/travel-trip-steps-successfully-completed-img.png"
            alt={displayText}
            className="step-completed-image"
          />
        ) : (
          <span className={circleClassName}>{stepNumber}</span>
        )}
        <p className={textClassName}>{displayText}</p>
      </li>
    )
  }

  return <ul className="steps-list">{stepsList.map(renderStep)}</ul>
}

export default StepsList
