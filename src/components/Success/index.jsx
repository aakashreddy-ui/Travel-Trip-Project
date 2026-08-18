import './index.css'

const confirmedImage =
  'https://assets.ccbp.in/frontend/react-js/travel-trip-steps-successfully-completed-img.png'

const Success = ({onBookNewTrip}) => {
  return (
    <div className="success-card">
      <img src={confirmedImage} alt="confirmed" />

      <h2>Awesome!</h2>

      <p>Your booking has been confirmed</p>

      <button type="button" onClick={onBookNewTrip}>
        Book New Trip
      </button>
    </div>
  )
}

export default Success