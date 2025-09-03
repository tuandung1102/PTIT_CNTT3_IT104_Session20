import React, { useReducer } from 'react';

const reducer = (state, action) => {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    case 'DECREMENT':
      return { count: state.count - 1 };
    default:
      return state;
  }
};

export default function Bai7() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <div>
      <h2>Bộ đếm: {state.count}</h2>
      <button onClick={() => dispatch({ type: 'INCREMENT' })}>
        Tăng
      </button>
      <button onClick={() => dispatch({ type: 'DECREMENT' })}>
        Giảm
      </button>
    </div>
  );
}