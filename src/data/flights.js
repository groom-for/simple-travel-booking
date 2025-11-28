export const flights = [
  {
    countryCode: 'US',
    countryName: '미국',
    basePrice: 1000000,
    imageUrl:
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=600&q=60',
    description: '뉴욕과 샌프란시스코를 잇는 인기 라우트',
  },
  {
    countryCode: 'UK',
    countryName: '잉글랜드',
    basePrice: 900000,
    imageUrl:
      'https://images.unsplash.com/photo-1473951574080-01fe45ec8643?auto=format&fit=crop&w=600&q=60',
    description: '런던 히드로 직항 + 왕복 교통권 포함',
  },
  {
    countryCode: 'ES',
    countryName: '스페인',
    basePrice: 850000,
    imageUrl:
      'https://images.unsplash.com/photo-1505765050516-f72dcac9c60e?auto=format&fit=crop&w=600&q=60',
    description: '바르셀로나 & 마드리드 노선 선택 가능',
  },
  {
    countryCode: 'NZ',
    countryName: '뉴질랜드',
    basePrice: 1100000,
    imageUrl:
      'https://images.unsplash.com/photo-1502786129293-79981df4e689?auto=format&fit=crop&w=600&q=60',
    description: '남섬 절경을 바라보는 여유로운 여행',
  },
];

export const flightOptions = [
  { id: 'extra_baggage', label: '추가 수하물', price: 50000 },
  { id: 'meal_upgrade', label: '기내식 업그레이드', price: 30000 },
  { id: 'seat_upgrade', label: '좌석 업그레이드', price: 70000 },
  { id: 'insurance', label: '여행자 보험', price: 20000 },
];
