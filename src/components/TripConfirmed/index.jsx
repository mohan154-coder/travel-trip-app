import './index.css'

const TripConfirmed = props => {
  const {onClickBookNewTrip} = props

  return (
    <div className="step-card confirmed-card">
      <img
        src="https://assets.ccbp.in/frontend/react-js/travel-trip-steps-successfully-completed-img.png"
        alt="success"
        className="success-image"
      />
      <h1 className="confirmed-title">Awesome!</h1>
      <p className="confirmed-text">Your booking has been confirmed</p>
      <button
        type="button"
        className="primary-button"
        onClick={onClickBookNewTrip}
      >
        Book New Trip
      </button>
    </div>
  )
}

export default TripConfirmed
