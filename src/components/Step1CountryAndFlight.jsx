import { formatCurrency } from '../utils/formatCurrency.js';

export function Step1CountryAndFlight({
  flights,
  selectedFlight,
  onSelectCountry,
  onSelectFlight,
  onNext,
}) {
  const handleSelectFlight = (flight) => {
    onSelectCountry(flight.countryCode);
    onSelectFlight(flight);
  };

  const handleNextClick = () => {
    if (!selectedFlight) {
      alert('먼저 원하는 국가/항공편을 선택해주세요.');
      return;
    }
    onNext();
  };

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">STEP 1</p>
          <h2>어디로 떠나고 싶으신가요?</h2>
          <p className="muted">국가를 선택하면 대표 항공권 정보가 보여집니다.</p>
        </div>
      </div>

      <div className="flight-grid">
        {flights.map((flight) => {
          const isSelected = selectedFlight?.countryCode === flight.countryCode;
          return (
            <button
              type="button"
              className={`flight-card ${isSelected ? 'selected' : ''}`}
              key={flight.countryCode}
              onClick={() => handleSelectFlight(flight)}
            >
              <img src={flight.imageUrl} alt={`${flight.countryName} 대표 이미지`} className="flight-image" />
              <div className="flight-card-body">
                <div>
                  <div className="flight-country">{flight.countryName}</div>
                  <p className="flight-desc">{flight.description}</p>
                </div>
                <p className="flight-price">{formatCurrency(flight.basePrice)}</p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="step-actions">
        <button type="button" className="primary-btn" onClick={handleNextClick}>
          다음 단계
        </button>
      </div>
    </section>
  );
}
