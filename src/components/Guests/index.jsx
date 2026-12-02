import './index.css'

const Guests = props => {
  const {
    adults,
    children,
    infants,
    onChangeAdults,
    onChangeChildren,
    onChangeInfants,
    onClickPrevious,
    onClickNext,
  } = props

  const handleDecreaseAdults = () => {
    if (adults > 1) {
      onChangeAdults(previousCount => previousCount - 1)
    }
  }

  const handleIncreaseAdults = () => {
    onChangeAdults(previousCount => previousCount + 1)
  }

  const handleDecreaseChildren = () => {
    if (children > 0) {
      onChangeChildren(previousCount => previousCount - 1)
    }
  }

  const handleIncreaseChildren = () => {
    onChangeChildren(previousCount => previousCount + 1)
  }

  const handleDecreaseInfants = () => {
    if (infants > 0) {
      onChangeInfants(previousCount => previousCount - 1)
    }
  }

  const handleIncreaseInfants = () => {
    onChangeInfants(previousCount => previousCount + 1)
  }

  const renderGuestRow = (title, ageText, count, onDecrease, onIncrease) => (
    <li className="guest-row">
      <div>
        <p className="guest-title">{title}</p>
        <p className="guest-age">{ageText}</p>
      </div>
      <div className="counter">
        <button type="button" className="counter-button" onClick={onDecrease}>
          -
        </button>
        <p className="guest-count">{count}</p>
        <button type="button" className="counter-button" onClick={onIncrease}>
          +
        </button>
      </div>
    </li>
  )

  return (
    <>
      <h1 className="travel-trip-step-title">Guests</h1>
      <p className="step-description">Select your guests</p>
      <div className="step-card guests-card">
        <ul className="guests-list">
          {renderGuestRow(
            'Adults',
            'Age 13 or above',
            adults,
            handleDecreaseAdults,
            handleIncreaseAdults,
          )}
          {renderGuestRow(
            'Children',
            'Age 2-12',
            children,
            handleDecreaseChildren,
            handleIncreaseChildren,
          )}
          {renderGuestRow(
            'Infants',
            'under 2',
            infants,
            handleDecreaseInfants,
            handleIncreaseInfants,
          )}
        </ul>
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

export default Guests
