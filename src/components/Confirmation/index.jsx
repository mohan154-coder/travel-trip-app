import './index.css'

const Confirmation = props => {
  const {
    name,
    startLocation,
    endLocation,
    startDate,
    endDate,
    totalGuests,
    assistanceText,
    onClickCancel,
    onClickConfirm,
  } = props

  const renderDetail = (labelText, value) => (
    <li className="detail-row">
      <p className="detail-label">{labelText}</p>
      <p className="detail-value">{value}</p>
    </li>
  )

  return (
    <>
      <h1 className="travel-trip-step-title">Confirmation</h1>
      <p className="step-description">Confirm your details</p>
      <div className="step-card confirmation-card">
        <ul className="details-list">
          {renderDetail('Name:', name)}
          {renderDetail('Start Location:', startLocation)}
          {renderDetail('End Location:', endLocation)}
          {renderDetail('Start Date:', startDate)}
          {renderDetail('End Date:', endDate)}
          {renderDetail('Guests:', totalGuests)}
          {renderDetail('Travel Assistance:', assistanceText)}
        </ul>
        <div className="button-row">
          <button
            type="button"
            className="secondary-button"
            onClick={onClickCancel}
          >
            Cancel
          </button>
          <button
            type="button"
            className="primary-button"
            onClick={onClickConfirm}
          >
            Confirm
          </button>
        </div>
      </div>
    </>
  )
}

export default Confirmation
