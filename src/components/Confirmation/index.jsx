import './index.css'

const Confirmation = ({
  name,
  startLocation,
  endLocation,
  startDate,
  endDate,
  adults,
  children,
  infants,
  needAssistance,
  assistance,
  onPrevious,
  onCancel,
  onConfirm,
}) => {
  const totalGuests = adults + children + infants

  return (
    <div className="confirmation-container">
      <div className="heading">
        <h2>Confirmation</h2>
        <p>Check your trip details</p>
      </div>

      <div className="confirmation-card">
        <div className="detail">
          <span>Name</span>
          <p>{name}</p>
        </div>

        <div className="detail">
          <span>Start Location</span>
          <p>{startLocation}</p>
        </div>

        <div className="detail">
          <span>End Location</span>
          <p>{endLocation}</p>
        </div>

        <div className="detail">
          <span>Start Date</span>
          <p>{startDate}</p>
        </div>

        <div className="detail">
          <span>End Date</span>
          <p>{endDate}</p>
        </div>

        <div className="detail">
          <span>Guests</span>
          <p>{totalGuests}</p>
        </div>

        <div className="detail">
          <span>Travel Assistance</span>
          <p>
            {needAssistance
              ? assistance || 'Not selected'
              : 'Not needed'}
          </p>
        </div>

        <div className="buttons">
          <button
            type="button"
            className="previous-button"
            onClick={onPrevious}  > Previous  </button>

          <button
            type="button"
            className="cancel-button"
            onClick={onCancel}
          >
            Cancel
          </button>

          <button
            type="button"
            className="next-button"
            onClick={onConfirm}
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  )
}

export default Confirmation