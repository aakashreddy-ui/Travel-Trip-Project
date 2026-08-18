



import './index.css'

const YourDetails = ({
  name,
  setName,
  startLocation,
  setStartLocation,
  endLocation,
  setEndLocation,
  error,
  onNext,
}) => {
  return (
    <div className="details-container">
      <div className="heading">
        <h2>Your Details</h2>
        <p>Enter your name and location details</p>
      </div>

      <div className="details-card">
        <div className="input-container">
          <label htmlFor="name">Name</label>

          <input
            id="name"
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={event => setName(event.target.value)}
          />
        </div>

        <div className="input-container">
          <label htmlFor="start-location">
            Start Location
          </label>

          <input
            id="start-location"
            type="text"
            placeholder="Enter Start Location"
            value={startLocation}
            onChange={event =>
              setStartLocation(event.target.value)
            }
          />
        </div>

        <div className="input-container">
          <label htmlFor="end-location">
            End Location
          </label>

          <input
            id="end-location"
            type="text"
            placeholder="Enter End Location"
            value={endLocation}
            onChange={event =>
              setEndLocation(event.target.value)
            }
          />
        </div>

        {error !== '' && (
          <p className="error-message">{error}</p>
        )}

        <button type="button" onClick={onNext}>
          Next
        </button>
      </div>
    </div>
  )
}

export default YourDetails