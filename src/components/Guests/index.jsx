import './index.css'

const Guests = ({
  adults,
  children,
  infants,
  setAdults,
  setChildren,
  setInfants,
  onPrevious,
  onNext,
}) => {
  const decreaseAdults = () => {
    if (adults > 1) {
      setAdults(adults - 1)
    }
  }

  const increaseAdults = () => {
    setAdults(adults + 1)
  }

  const decreaseChildren = () => {
    if (children > 0) {
      setChildren(children - 1)
    }
  }

  const increaseChildren = () => {
    setChildren(children + 1)
  }

  const decreaseInfants = () => {
    if (infants > 0) {
      setInfants(infants - 1)
    }
  }

  const increaseInfants = () => {
    setInfants(infants + 1)
  }

  return (
    <div className="guests-container">
      <div className="heading">
        <h2>Guests</h2>
        <p>Select your guests</p>
      </div>

      <div className="guests-card">
        <div className="guest-row">
          <div>
            <h3>Adults</h3>
            <p>Age 13 or above</p>
          </div>

          <div className="counter">
            <button type="button" onClick={decreaseAdults}>
              -
            </button>

            <span>{adults}</span>

            <button type="button" onClick={increaseAdults}>
              +
            </button>
          </div>
        </div>

        <div className="guest-row">
          <div>
            <h3>Children</h3>
            <p>Age 2-12</p>
          </div>

          <div className="counter">
            <button type="button" onClick={decreaseChildren}>
              -
            </button>

            <span>{children}</span>

            <button type="button" onClick={increaseChildren}>
              +
            </button>
          </div>
        </div>

        <div className="guest-row">
          <div>
            <h3>Infants</h3>
            <p>Under 1</p>
          </div>

          <div className="counter">
            <button type="button" onClick={decreaseInfants}>
              -
            </button>

            <span>{infants}</span>

            <button type="button" onClick={increaseInfants}>
              +
            </button>
          </div>
        </div>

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

export default Guests