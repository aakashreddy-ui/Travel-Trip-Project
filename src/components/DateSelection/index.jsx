import './index.css'

const DateSelection = ({
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  error,
  onPrevious,
  onNext,
}) => {
  return (
    <div className="date-container">
      <div className="heading">
        <h2>Date Selection</h2>
        <p>Select your Start and End Date</p>
      </div>

      <div className="date-card">
        <div className="date-input">
          <label htmlFor="start-date">Start Date</label>

          <input
            id="start-date"
            type="date"
            value={startDate}
            onChange={event =>
              setStartDate(event.target.value)
            }
          />
        </div>

        <div className="date-input">
          <label htmlFor="end-date">End Date</label>

          <input
            id="end-date"
            type="date"
            value={endDate}
            onChange={event =>
              setEndDate(event.target.value)
            }
          />
        </div>

        {error !== '' && (
          <p className="error-message">{error}</p>
        )}

        <div className="buttons">
          <button
            type="button"
            className="previous-button"
            onClick={onPrevious}
          >
            Previous
          </button>

          <button
            type="button"
            className="next-button"
            onClick={onNext}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  )
}

export default DateSelection