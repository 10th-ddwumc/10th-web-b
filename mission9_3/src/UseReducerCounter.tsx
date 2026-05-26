import { useReducer } from 'react';

// 1. 타입 정의
interface IState {
  counter: number;
}

interface IAction {
  type: 'INCREASE' | 'DECREASE' | 'RESET_TO_ZERO';
  payload?: number; // 페이로드를 통해 원하는 증가/감소폭 전달
}

const initialState: IState = { counter: 0 };

// 2. 리듀서 함수 정의 (비즈니스 로직 처리)
function reducer(state: IState, action: IAction): IState {
  switch (action.type) {
    case 'INCREASE':
      // ...state를 통해 원본 상태를 복사(불변성 유지)한 뒤 값 변경
      return { ...state, counter: state.counter + (action.payload || 1) };
    case 'DECREASE':
      return { ...state, counter: state.counter - (action.payload || 1) };
    case 'RESET_TO_ZERO':
      return { ...state, counter: 0 };
    default:
      return state;
  }
}

export default function UseReducerCounter() {
  // 3. 컴포넌트 내에서 useReducer 선언
  const [state, dispatch] = useReducer(reducer, initialState);

  const buttonStyle = {
    padding: '8px 16px',
    margin: '0 5px',
    fontSize: '14px',
    cursor: 'pointer',
    backgroundColor: '#6c757d',
    color: 'white',
    border: 'none',
    borderRadius: '4px'
  };

  return (
    <div style={{ padding: '20px', textAlign: 'center', borderTop: '2px solid #eee', marginTop: '20px' }}>
      <h3>useReducer 사용</h3>
      <h1>카운트: {state.counter}</h1>
      
      {/* 액션 객체(type)를 dispatch 함수에 전달 */}
      <button style={buttonStyle} onClick={() => dispatch({ type: 'INCREASE' })}>증가</button>
      <button style={buttonStyle} onClick={() => dispatch({ type: 'DECREASE' })}>감소</button>
      <button style={buttonStyle} onClick={() => dispatch({ type: 'RESET_TO_ZERO' })}>초기화</button>
      
      {/* payload를 전달하여 특정 값(예: 3)만큼 증가 */}
      <button style={{ ...buttonStyle, backgroundColor: '#28a745' }} onClick={() => dispatch({ type: 'INCREASE', payload: 3 })}>
        3 증가
      </button>
    </div>
  );
}
