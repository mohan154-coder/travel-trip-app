import {useState} from 'react'
import StepsList from '../StepsList'
import YourDetails from '../YourDetails'
import DateSelection from '../DateSelection'
import Guests from '../Guests'
import TravelAssistance from '../TravelAssistance'
import Confirmation from '../Confirmation'
import TripConfirmed from '../TripConfirmed'
import './index.css'

const initialStepsList = [
  {stepId: 'YOUR_DETAILS', displayText: 'Your Details'},
  {stepId: 'DATE_SELECTION', displayText: 'Date Selection'},
  {stepId: 'GUESTS', displayText: 'Guests'},
  {stepId: 'TRAVEL_ASSISTANCE', displayText: 'Travel Assistance'},
  {stepId: 'CONFIRMATION', displayText: 'Confirmation'},
]

const TravelTrip = () => {
  const [activeStepIndex, setActiveStepIndex] = useState(0)
  const [name, setName] = useState('')
  const [startLocation, setStartLocation] = useState('')
  const [endLocation, setEndLocation] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [adults, setAdults] = useState(1)
  const [children, setChildren] = useState(0)
  const [infants, setInfants] = useState(0)
  const [isAssistanceNeeded, setIsAssistanceNeeded] = useState(false)
  const [assistance, setAssistance] = useState('Car')

  const handleNext = () => {
    setActiveStepIndex(previousIndex => previousIndex + 1)
  }

  const handlePrevious = () => {
    setActiveStepIndex(previousIndex => previousIndex - 1)
  }

  const handleReset = () => {
    setActiveStepIndex(0)
    setName('')
    setStartLocation('')
    setEndLocation('')
    setStartDate('')
    setEndDate('')
    setAdults(1)
    setChildren(0)
    setInfants(0)
    setIsAssistanceNeeded(false)
    setAssistance('Car')
  }

  const renderActiveStep = () => {
    if (activeStepIndex === 0) {
      return (
        <YourDetails
          name={name}
          startLocation={startLocation}
          endLocation={endLocation}
          onChangeName={setName}
          onChangeStartLocation={setStartLocation}
          onChangeEndLocation={setEndLocation}
          onClickNext={handleNext}
        />
      )
    }

    if (activeStepIndex === 1) {
      return (
        <DateSelection
          startDate={startDate}
          endDate={endDate}
          onChangeStartDate={setStartDate}
          onChangeEndDate={setEndDate}
          onClickPrevious={handlePrevious}
          onClickNext={handleNext}
        />
      )
    }

    if (activeStepIndex === 2) {
      return (
        <Guests
          adults={adults}
          children={children}
          infants={infants}
          onChangeAdults={setAdults}
          onChangeChildren={setChildren}
          onChangeInfants={setInfants}
          onClickPrevious={handlePrevious}
          onClickNext={handleNext}
        />
      )
    }

    if (activeStepIndex === 3) {
      return (
        <TravelAssistance
          isAssistanceNeeded={isAssistanceNeeded}
          assistance={assistance}
          onChangeAssistanceNeeded={setIsAssistanceNeeded}
          onChangeAssistance={setAssistance}
          onClickPrevious={handlePrevious}
          onClickNext={handleNext}
        />
      )
    }

    if (activeStepIndex === 4) {
      const totalGuests = adults + children + infants
      const assistanceText = isAssistanceNeeded ? assistance : 'Not Needed'

      return (
        <Confirmation
          name={name}
          startLocation={startLocation}
          endLocation={endLocation}
          startDate={startDate}
          endDate={endDate}
          totalGuests={totalGuests}
          assistanceText={assistanceText}
          onClickCancel={handleReset}
          onClickConfirm={handleNext}
        />
      )
    }

    return <TripConfirmed onClickBookNewTrip={handleReset} />
  }

  return (
    <div className="travel-trip-page">
      <div className="travel-trip-card">
        <div className="travel-trip-sidebar">
          <h1 className="travel-trip-title">Travel Trip</h1>
          <StepsList
            stepsList={initialStepsList}
            activeStepIndex={activeStepIndex}
          />
        </div>
        <div className="travel-trip-content">{renderActiveStep()}</div>
      </div>
    </div>
  )
}

export default TravelTrip
