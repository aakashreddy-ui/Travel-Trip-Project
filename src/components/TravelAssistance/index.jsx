import './index.css'

const TravelAssistance = ({
  needAssistance,
  setNeedAssistance,
  assistance,
  setAssistance,
  onPrevious,
  onNext,
}) => {
  const handleAssistance = event => {
    setNeedAssistance(event.target.checked)

    if (!event.target.checked) {
      setAssistance('')
    }
  }

  return (
    <div className="assistance-container">
      <div className="heading">
        <h2>Travel Assistance</h2>
        <p>Select your travel assistance</p>
      </div>

      <div className="assistance-card">
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={needAssistance}
            onChange={handleAssistance}   />
          Travel Assistance Needed
        </label>

        {needAssistance && (
          <div className="assistance-options">
            <label>
              <input
                type="radio"
                name="assistance"
                value="Bus"
                checked={assistance === 'Bus'}
                onChange={event =>
                    setAssistance(event.target.value)
                }
              />
              Bus
            </label>

            <label>
              <input
                type="radio"
                name="assistance"
                value="Train"
                checked={assistance === 'Train'}
                onChange={event =>
                  setAssistance(event.target.value)
                }
              />
              Train
            </label>

            <label>
              <input
                type="radio"
                name="assistance"
                value="Flight"
                checked={assistance === 'Flight'}
                onChange={event =>
                  setAssistance(event.target.value)
                }
              />
              Flight
            </label>
          </div>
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

export default TravelAssistance