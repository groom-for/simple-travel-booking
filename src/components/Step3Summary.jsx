import { formatCurrency } from '../utils/formatCurrency.js';

export function Step3Summary({
  selectedFlight,
  selectedOptions,
  totalPrice,
  onBackToOptions,
  onGoToPayment,
}) {
  if (!selectedFlight) {
    return (
      <section className="panel">
        <p>선택한 항공편이 없습니다. 처음으로 돌아가주세요.</p>
        <div className="step-actions">
          <button type="button" className="secondary-btn" onClick={onBackToOptions}>
            이전 단계로
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">STEP 3</p>
          <h2>선택 내용 요약</h2>
          <p className="muted">아래 정보를 확인하고 결제로 넘어가세요.</p>
        </div>
      </div>

      <div className="summary-card">
        <div className="summary-row">
          <span>국가</span>
          <strong>{selectedFlight.countryName}</strong>
        </div>
        <div className="summary-row">
          <span>기본 항공권</span>
          <strong>{formatCurrency(selectedFlight.basePrice)}</strong>
        </div>
        <div className="summary-column">
          <span>선택 옵션</span>
          {selectedOptions.length === 0 ? (
            <p className="muted">선택된 옵션이 없습니다.</p>
          ) : (
            <ul className="option-summary">
              {selectedOptions.map((option) => (
                <li key={option.id}>
                  <span>{option.label}</span>
                  <span>{formatCurrency(option.price)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="summary-total">총 합계 {formatCurrency(totalPrice)}</div>
      </div>

      <div className="step-actions">
        <button type="button" className="secondary-btn" onClick={onBackToOptions}>
          옵션 다시 선택
        </button>
        <button type="button" className="primary-btn" onClick={onGoToPayment}>
          결제하기
        </button>
      </div>
    </section>
  );
}
