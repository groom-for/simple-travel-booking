import { useState } from 'react';
import { formatCurrency } from '../utils/formatCurrency.js';

export function Step4Payment({ totalPrice, onBack, onPay }) {
  const [formValues, setFormValues] = useState({
    name: '',
    email: '',
    cardNumber: '',
    expiry: '',
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const hasEmpty = Object.values(formValues).some((value) => !value.trim());
    if (hasEmpty) {
      alert('모든 결제 정보를 입력해주세요.');
      return;
    }
    onPay(formValues);
  };

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">STEP 4</p>
          <h2>결제 정보 입력</h2>
          <p className="muted">실제 결제는 이뤄지지 않고, 데모 폼만 동작합니다.</p>
        </div>
        <div className="total-pill">총 금액 {formatCurrency(totalPrice)}</div>
      </div>

      <form className="payment-form" onSubmit={handleSubmit}>
        <label>
          <span>이름</span>
          <input
            type="text"
            name="name"
            placeholder="탑승객 이름"
            value={formValues.name}
            onChange={handleChange}
          />
        </label>
        <label>
          <span>이메일</span>
          <input
            type="email"
            name="email"
            placeholder="example@email.com"
            value={formValues.email}
            onChange={handleChange}
          />
        </label>
        <label>
          <span>카드 번호</span>
          <input
            type="text"
            name="cardNumber"
            placeholder="####-####-####-####"
            value={formValues.cardNumber}
            onChange={handleChange}
          />
        </label>
        <label>
          <span>유효기간</span>
          <input
            type="text"
            name="expiry"
            placeholder="MM/YY"
            value={formValues.expiry}
            onChange={handleChange}
          />
        </label>

        <div className="step-actions">
          <button type="button" className="secondary-btn" onClick={onBack}>
            뒤로가기
          </button>
          <button type="submit" className="primary-btn">
            결제하기
          </button>
        </div>
      </form>
    </section>
  );
}
