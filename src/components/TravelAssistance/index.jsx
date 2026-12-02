import './index.css'

const assistanceOptionsList = [
  {displayText: 'Car'},
  {displayText: 'Bus'},
  {displayText: 'Train'},
  {displayText: 'Flight'},
]

const TravelAssistance = props => {
  const {
    isAssistanceNeeded,
    assistance,
    onChangeAssistanceNeeded,
    onChangeAssistance,
    onClickPrevious,
    onClickNext,
  } = props

  const handleCheckboxChange = event => {
    onChangeAssistanceNeeded(event.target.checked)
  }

  const handleSelectChange = event => {
    onChangeAssistance(event.target.value)
  }

  const renderOption = eachOption => {
    const {displayText} = eachOption
    return (
      <option key={displayText} value={displayText}>
        {displayText}
      </option>
    )
  }

  return (
    <>
      <h1 className="travel-trip-step-title">Travel Assistance</h1>
      <p className="step-description">Select your travel assistance</p>
      <div className="step-card assistance-card">
        <div className="checkbox-row">
          <input
            id="assistanceNeeded"
            type="checkbox"
            checked={isAssistanceNeeded}
            onChange={handleCheckboxChange}
          />
          <label
            className="input-label checkbox-label"
            htmlFor="assistanceNeeded"
          >
            Travel Assistance Needed
          </label>
        </div>
        {isAssistanceNeeded && (
          <div className="input-group">
            <label className="input-label" htmlFor="assistance">
              Travel Assistance
            </label>
            <select
              id="assistance"
              className="input-field"
              value={assistance}
              onChange={handleSelectChange}
            >
              {assistanceOptionsList.map(renderOption)}
            </select>
          </div>
        )}
        <div className="button-row">
          <button
            type="button"
            className="secondary-button"
            onClick={onClickPrevious}
          >
            Previous
          </button>
          <button
            type="button"
            className="primary-button"
            onClick={onClickNext}
          >
            Next
          </button>
        </div>
      </div>
    </>
  )
}

export default TravelAssistance
