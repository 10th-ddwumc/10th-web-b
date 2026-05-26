import { useReducer, useState } from 'react';

// 1. 타입 정의 (에러 상태 추가)
interface IState {
  department: string;
  error: string | null;
}

interface IAction {
  type: 'CHANGE_DEPARTMENT';
  payload: string;
}

const initialState: IState = {
  department: '소프트웨어 개발자',
  error: null,
};

// 2. 복잡한 비즈니스 로직을 리듀서에 캡슐화
function reducer(state: IState, action: IAction): IState {
  switch (action.type) {
    case 'CHANGE_DEPARTMENT':
      const newDepartment = action.payload;
      
      // 입력받은 직무가 '카드 메이커'가 아닐 경우 에러 반환
      if (newDepartment !== '카드 메이커') {
        return {
          ...state, // 기존 상태(디파트먼트 등) 유지
          error: '거부권 행사 가능. 카드 메이커만 입력 가능합니다.',
        };
      }
      
      // '카드 메이커'일 경우 정상 변경
      return {
        ...state,
        department: newDepartment,
        error: null,
      };
    default:
      return state;
  }
}

export default function UseReducerCompany() {
  const [state, dispatch] = useReducer(reducer, initialState);
  
  // 인풋 값을 임시로 저장하기 위한 useState
  const [inputVal, setInputVal] = useState('');

  const handleChangeDepartment = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputVal(e.target.value);
  };

  const handleSubmit = () => {
    // dispatch를 통해 리듀서로 값 전달
    dispatch({ type: 'CHANGE_DEPARTMENT', payload: inputVal });
  };

  return (
    <div style={{ padding: '20px', textAlign: 'center', borderTop: '2px solid #eee', marginTop: '20px' }}>
      <h3>useReducer 비즈니스 로직 캡슐화 (Company)</h3>
      <h1 className="text-3xl font-bold mb-4">{state.department}</h1>
      {state.error && <p className="text-red-500 font-bold mb-4">{state.error}</p>}
      
      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
          <input
            type="text"
            value={inputVal}
            onChange={handleChangeDepartment}
            placeholder="변경하고 싶은 직무를 입력해주세요."
            style={{
              padding: '10px',
              width: '400px',
              border: '2px solid #ddd',
              borderRadius: '8px'
            }}
          />
          <button 
            onClick={handleSubmit}
            style={{
              padding: '10px 20px',
              backgroundColor: '#000',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            직무 변경하기
          </button>
      </div>
      <p style={{ fontSize: '12px', color: '#999', marginTop: '10px' }}>* '카드 메이커'라고 입력해야 변경됩니다.</p>
    </div>
  );
}
