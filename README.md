# React Travel SPA

React + Vite 기반의 단일 페이지 여행 예약 데모입니다. currentStep 상태로 네 단계(국가 선택 → 옵션 선택 → 요약 → 결제)를 전환하며, 모든 데이터는 하드코딩된 배열로 관리합니다.

## 사용법

```bash
npm install
npm run dev
```

- 개발 서버: `http://localhost:5173`
- 프로덕션 번들 확인: `npm run build && npm run preview`

## 주요 구성

- `src/App.jsx`: 전역 상태와 단계 전환을 담당하는 루트 컴포넌트
- `src/components/*`: 각 단계별 프레젠테이션 컴포넌트
- `src/data/flights.js`: 국가/항공편, 옵션 데이터
- `src/utils/calculateTotalPrice.js`: 기본 요금 + 옵션 요금 합산 함수
- 스타일은 `src/App.css`, `src/index.css`에서 관리하며 8px 단위 여백과 이미지 라운딩 규칙을 맞췄습니다.


### preview 
![preview](./preview1.png)
![preview](./preview2.png)
![preview](./preview3.png)
![preview](./preview4.png)
