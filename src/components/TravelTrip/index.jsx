import {useState} from 'react'
import YourDetails from '../YourDetails'
import DateSelection from '../DateSelection'
import Guests from '../Guests'
import TravelAssistance from '../TravelAssistance'
import Confirmation from '../Confirmation'
import Success from '../Success'
import './index.css'

const steps = [
  {
    id: 1,
    displayText: 'Your Details',
  },
  {
    id: 2,
    displayText: 'Date Selection',
  },
  {
    id: 3,
    displayText: 'Guests',
  },
  {
    id: 4,
    displayText: 'Travel Assistance',
  },
  {
    id: 5,
    displayText: 'Confirmation',
  },
]

const confirmedImage =
  'https://assets.ccbp.in/frontend/react-js/travel-trip-steps-successfully-completed-img.png'

const TravelTrip = () => {
  const [currentStep, setCurrentStep] = useState(1)

  const [name, setName] = useState('')
  const [startLocation, setStartLocation] = useState('')
  const [endLocation, setEndLocation] = useState('')

  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')

  const [adults, setAdults] = useState(1)
  const [children, setChildren] = useState(0)
  const [infants, setInfants] = useState(0)

  const [needAssistance, setNeedAssistance] = useState(false)
  const [assistance, setAssistance] = useState('')

  const [error, setError] = useState('')
  const [dateError, setDateError] = useState('')

  const [isConfirmed, setIsConfirmed] = useState(false)

  const goToDetails = () => {
    if (name.trim() === '') {
      setError('Enter your name')
      return
    }

    if (startLocation.trim() === '') {
      setError('Enter your start location')
      return
    }

    if (endLocation.trim() === '') {
      setError('Enter your end location')
      return
    }

    setError('')
    setCurrentStep(2)
  }

  const goToGuests = () => {
    if (startDate === '') {
      setDateError('Select start date')
      return
    }

    if (endDate === '') {
      setDateError('Select end date')
      return
    }

    if (endDate < startDate) {
      setDateError('End date cannot be before start date')
      return
    }

    setDateError('')
    setCurrentStep(3)
  }

  const resetTrip = () => {
    setName('')
    setStartLocation('')
    setEndLocation('')

    setStartDate('')
    setEndDate('')

    setAdults(1)
    setChildren(0)
    setInfants(0)

    setNeedAssistance(false)
    setAssistance('')

    setError('')
    setDateError('')

    setIsConfirmed(false)
    setCurrentStep(1)
  }

  const renderCurrentStep = () => {
    if (currentStep === 1) {
      return (
        <YourDetails
          name={name}
          setName={setName}
          startLocation={startLocation}
          setStartLocation={setStartLocation}
          endLocation={endLocation}
          setEndLocation={setEndLocation}
          error={error}
          onNext={goToDetails}
        />
      )
    }

    if (currentStep === 2) {
      return (
        <DateSelection
          startDate={startDate}
          setStartDate={setStartDate}
          endDate={endDate}
          setEndDate={setEndDate}
          error={dateError}
          onPrevious={() => setCurrentStep(1)}
          onNext={goToGuests}
        />
      )
    }

    if (currentStep === 3) {
      return (
        <Guests
          adults={adults}
          children={children}
          infants={infants}
          setAdults={setAdults}
          setChildren={setChildren}
          setInfants={setInfants}
          onPrevious={() => setCurrentStep(2)}
          onNext={() => setCurrentStep(4)}
        />
      )
    }

    if (currentStep === 4) {
      return (
        <TravelAssistance
          needAssistance={needAssistance}
          setNeedAssistance={setNeedAssistance}
          assistance={assistance}
          setAssistance={setAssistance}
          onPrevious={() => setCurrentStep(3)}
          onNext={() => setCurrentStep(5)}
        />
      )
    }

    return (
      <Confirmation
        name={name}
        startLocation={startLocation}
        endLocation={endLocation}
        startDate={startDate}
        endDate={endDate}
        adults={adults}
        children={children}
        infants={infants}
        needAssistance={needAssistance}
        assistance={assistance}
        onPrevious={() => setCurrentStep(4)}
        onCancel={resetTrip}
        onConfirm={() => setIsConfirmed(true)}
      />
    )
  }

  return (
    <div className="travel-page">
      <div className="travel-container">

                                       {/* LEFT SIDEBAR */}

        <div className="sidebar">
          <h1>Travel Trip</h1>

          <div className="steps">
            {steps.map(item => {
              const completed = item.id < currentStep || isConfirmed
              const active = item.id === currentStep && !isConfirmed

              return (
                <div
                  className={`step-item ${active ? 'active-step' : ''}`}
                  key={item.id}
                >
                  {completed ? (
                    <img
                      src={confirmedImage}
                      alt={item.displayText}
                    />
                  ) : (
                    <div className="step-number">
                      {item.id}
                    </div>
                  )}

                  <p>{item.displayText}</p>
                </div>
              )
            })}
          </div>
        </div>

                                           {/* RIGHT SIDE */}

        <div className="main-content">
          {isConfirmed ? (
            <Success onBookNewTrip={resetTrip} />
          ) : (
            renderCurrentStep()
          )}
        </div>

      </div>
    </div>
  )
}

export default TravelTrip