import { useMemo, useState } from 'react';
import { flights, flightOptions } from './data/flights.js';
import { calculateTotalPrice } from './utils/calculateTotalPrice.js';
import { Step1CountryAndFlight } from './components/Step1CountryAndFlight.jsx';
import { Step2Options } from './components/Step2Options.jsx';
import { Step3Summary } from './components/Step3Summary.jsx';
import { Step4Payment } from './components/Step4Payment.jsx';
import { PaymentComplete } from './components/PaymentComplete.jsx';
import './App.css';

const steps = [
  { id: 1, label: '국가/비행기' },
  { id: 2, label: '옵션 선택' },
  { id: 3, label: '선택 요약' },
  { id: 4, label: '결제 정보' },
];

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [isPaid, setIsPaid] = useState(false);

  const totalPrice = useMemo(
    () => calculateTotalPrice(selectedFlight, selectedOptions),
    [selectedFlight, selectedOptions],
  );

  const goToStep = (step) => setCurrentStep(step);

  const handlePayComplete = () => {
    setIsPaid(true);
  };

  const resetBooking = () => {
    setCurrentStep(1);
    setSelectedCountry(null);
    setSelectedFlight(null);
    setSelectedOptions([]);
    setIsPaid(false);
  };

  const renderStep = () => {
    if (isPaid) {
      return (
        <PaymentComplete
          selectedFlight={selectedFlight}
          totalPrice={totalPrice}
          onReset={resetBooking}
        />
      );
    }

    switch (currentStep) {
      case 1:
        return (
          <Step1CountryAndFlight
            flights={flights}
            selectedFlight={selectedFlight}
            onSelectCountry={setSelectedCountry}
            onSelectFlight={(flight) => {
              setSelectedFlight(flight);
              setSelectedOptions([]);
            }}
            onNext={() => goToStep(2)}
          />
        );
      case 2:
        return (
          <Step2Options
            flightOptions={flightOptions}
            selectedFlight={selectedFlight}
            selectedOptions={selectedOptions}
            setSelectedOptions={setSelectedOptions}
            totalPrice={totalPrice}
            onPrev={() => goToStep(1)}
            onNext={() => goToStep(3)}
          />
        );
      case 3:
        return (
          <Step3Summary
            selectedFlight={selectedFlight}
            selectedOptions={selectedOptions}
            totalPrice={totalPrice}
            onBackToOptions={() => goToStep(2)}
            onGoToPayment={() => goToStep(4)}
          />
        );
      case 4:
        return (
          <Step4Payment
            totalPrice={totalPrice}
            onBack={() => goToStep(3)}
            onPay={handlePayComplete}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">TRAVEL LIGHT</p>
          <h1>단일 페이지 여행 예약</h1>
          <p className="muted">
            심플한 4단계 플로우로 국가를 선택하고, 옵션을 추가하고, 결제까지 빠르게 진행해보세요.
          </p>
        </div>
        <div className="selection-chip">
          {selectedCountry ? `선택: ${selectedCountry}` : '국가를 선택해주세요'}
        </div>
      </header>

      {!isPaid && (
        <div className="stepper">
          {steps.map((step) => {
            const status =
              currentStep === step.id ? 'active' : currentStep > step.id ? 'done' : 'upcoming';
            return (
              <div key={step.id} className={`stepper-item ${status}`}>
                <span>{step.id}</span>
                <p>{step.label}</p>
              </div>
            );
          })}
        </div>
      )}

      {renderStep()}
    </div>
  );
}

export default App;
