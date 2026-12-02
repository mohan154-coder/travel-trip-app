import {useState} from 'react'
import './index.css'

const YourDetails = props => {
  const {
    name,
    startLocation,
    endLocation,
    onChangeName,
    onChangeStartLocation,
    onChangeEndLocation,
    onClickNext,
  } = props

  const [nameError, setNameError] = useState('')
  const [startError, setStartError] = useState('')
  const [endError, setEndError] = useState('')

  const handleNameChange = event => {
    onChangeName(event.target.value)
  }

  const handleStartChange = event => {
    onChangeStartLocation(event.target.value)
  }

  const handleEndChange = event => {
    onChangeEndLocation(event.target.value)
  }

  const handleSubmit = event => {
    event.preventDefault()
    const isNameEmpty = name === ''
    const isStartEmpty = startLocation === ''
    const isEndEmpty = endLocation === ''

    setNameError(isNameEmpty ? 'Enter your name' : '')
    setStartError(isStartEmpty ? 'Enter your start location' : '')
    setEndError(isEndEmpty ? 'Enter your end location' : '')

    if (!isNameEmpty && !isStartEmpty && !isEndEmpty) {
      onClickNext()
    }
  }

  return (
    <>
      <h1 className="travel-trip-step-title">Your Details</h1>
      <p className="step-description">Enter your name and location details</p>
      <form className="step-card" onSubmit={handleSubmit}>
        <div className="input-group">
          <label className="input-label" htmlFor="name">
            Name
          </label>
          <input
            id="name"
            type="text"
            className="input-field"
            placeholder="Enter Name"
            value={name}
            onChange={handleNameChange}
          />
          {nameError !== '' && <p className="error-message">{nameError}</p>}
        </div>
        <div className="input-group">
          <label className="input-label" htmlFor="startLocation">
            Start Location
          </label>
          <input
            id="startLocation"
            type="text"
            className="input-field"
            placeholder="Enter Start Location"
            value={startLocation}
            onChange={handleStartChange}
          />
          {startError !== '' && <p className="error-message">{startError}</p>}
        </div>
        <div className="input-group">
          <label className="input-label" htmlFor="endLocation">
            End Location
          </label>
          <input
            id="endLocation"
            type="text"
            className="input-field"
            placeholder="Enter End Location"
            value={endLocation}
            onChange={handleEndChange}
          />
          {endError !== '' && <p className="error-message">{endError}</p>}
        </div>
        <div className="button-row">
          <button type="submit" className="primary-button">
            Next
          </button>
        </div>
      </form>
    </>
  )
}

export default YourDetails
