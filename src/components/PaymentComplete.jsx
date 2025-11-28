import { formatCurrency } from '../utils/formatCurrency.js';

export function PaymentComplete({ selectedFlight, totalPrice, onReset }) {
  return (
    <section className="panel">
      <div className="complete-card">
        <p className="eyebrow">PAYMENT</p>
        <h2>결제가 완료되었습니다 🎉</h2>
        {selectedFlight ? (
          <p>
            {selectedFlight.countryName} 여행이 준비됐어요. 결제 금액은 {formatCurrency(totalPrice)} 입니다.
          </p>
        ) : (
          <p>여행 예약이 정상적으로 완료되었습니다.</p>
        )}
        <button type="button" className="primary-btn" onClick={onReset}>
          처음으로 돌아가기
        </button>
      </div>
    </section>
  );
}
