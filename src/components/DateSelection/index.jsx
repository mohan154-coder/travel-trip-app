import {useState} from 'react'
import './index.css'

const DateSelection = props => {
  const {
    startDate,
    endDate,
    onChangeStartDate,
    onChangeEndDate,
    onClickPrevious,
    onClickNext,
  } = props

  const [startDateError, setStartDateError] = useState('')
  const [endDateError, setEndDateError] = useState('')

  const handleStartDateChange = event => {
    onChangeStartDate(event.target.value)
  }

  const handleEndDateChange = event => {
    onChangeEndDate(event.target.value)
  }

  const handleSubmit = event => {
    event.preventDefault()
    const isStartEmpty = startDate === ''
    const isEndEmpty = endDate === ''
    const isEndBeforeStart = !isStartEmpty && !isEndEmpty && endDate < startDate

    let endMessage = ''
    if (isEndEmpty) {
      endMessage = 'Select end date'
    } else if (isEndBeforeStart) {
      endMessage = 'The end date cannot be less than the start date'
    }

    setStartDateError(isStartEmpty ? 'Select start date' : '')
    setEndDateError(endMessage)

    if (!isStartEmpty && endMessage === '') {
      onClickNext()
    }
  }

  return (
    <>
      <h1 className="travel-trip-step-title">Date Selection</h1>
      <p className="step-description">Select your Start and End Date</p>
      <form className="step-card date-card" onSubmit={handleSubmit}>
        <div className="input-group">
          <label className="input-label" htmlFor="startDate">
            Start Date
          </label>
          <input
            id="startDate"
            type="date"
            className="input-field"
            value={startDate}
            onChange={handleStartDateChange}
          />
          {startDateError !== '' && (
            <p className="error-message">{startDateError}</p>
          )}
        </div>
        <div className="input-group">
          <label className="input-label" htmlFor="endDate">
            End Date
          </label>
          <input
            id="endDate"
            type="date"
            className="input-field"
            value={endDate}
            onChange={handleEndDateChange}
          />
          {endDateError !== '' && (
            <p className="error-message">{endDateError}</p>
          )}
        </div>
        <div className="button-row">
          <button
            type="button"
            className="secondary-button"
            onClick={onClickPrevious}
          >
            Previous
          </button>
          <button type="submit" className="primary-button">
            Next
          </button>
        </div>
      </form>
    </>
  )
}

export default DateSelection
