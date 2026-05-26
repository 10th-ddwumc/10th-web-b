import { useState } from 'react';

export default function UseStateCounter() {
  const [count, setCount] = useState(0);

  const handleIncrease = () => {
    setCount(count + 1); // 셋 펑션으로 상태 업데이트
  };

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h3>useState 사용</h3>
      <h1>카운트: {count}</h1>
      <button 
        onClick={handleIncrease}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          cursor: 'pointer',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '5px'
        }}
      >
        증가
      </button>
    </div>
  );
}
