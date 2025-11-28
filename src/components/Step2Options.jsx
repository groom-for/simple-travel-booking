import { formatCurrency } from '../utils/formatCurrency.js';

export function Step2Options({
  flightOptions,
  selectedFlight,
  selectedOptions,
  setSelectedOptions,
  totalPrice,
  onPrev,
  onNext,
}) {
  if (!selectedFlight) {
    return (
      <section className="panel">
        <p>먼저 항공편을 선택해주세요.</p>
        <div className="step-actions">
          <button type="button" className="secondary-btn" onClick={onPrev}>
            이전 단계
          </button>
        </div>
      </section>
    );
  }

  const toggleOption = (option) => {
    const exists = selectedOptions.some((item) => item.id === option.id);
    if (exists) {
      setSelectedOptions(selectedOptions.filter((item) => item.id !== option.id));
    } else {
      setSelectedOptions([...selectedOptions, option]);
    }
  };

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">STEP 2</p>
          <h2>추가 옵션을 선택하세요</h2>
          <p className="muted">선택하지 않아도 다음 단계로 이동할 수 있습니다.</p>
        </div>
        <div className="current-flight">{selectedFlight.countryName}</div>
      </div>

      <ul className="options-list">
        {flightOptions.map((option) => {
          const checked = selectedOptions.some((item) => item.id === option.id);
          return (
            <li key={option.id} className={checked ? 'option-item selected' : 'option-item'}>
              <label className="option-label">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleOption(option)}
                />
                <span>
                  <strong>{option.label}</strong>
                  <small>{formatCurrency(option.price)}</small>
                </span>
              </label>
            </li>
          );
        })}
      </ul>

      <div className="total-pill">총 금액: {formatCurrency(totalPrice)}</div>

      <div className="step-actions">
        <button type="button" className="secondary-btn" onClick={onPrev}>
          이전 단계
        </button>
        <button type="button" className="primary-btn" onClick={onNext}>
          요약 보기
        </button>
      </div>
    </section>
  );
}
