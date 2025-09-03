import React, { useReducer } from 'react';

const reducer = (state, action) => {
  switch (action.type) {
    case 'UPDATE_NAME':
      return { ...state, name: action.payload };
    case 'UPDATE_EMAIL':
      return { ...state, email: action.payload };
    default:
      return state;
  }
};

export default function Bai8() {
  const [state, dispatch] = useReducer(reducer, { name: '', email: '' });

  return (
    <div>
      <h2>User Information Form</h2>
      <form>
        <label>Tên:</label><br />
        <input
          type="text"
          value={state.name}
          onChange={(e) => dispatch({ type: 'UPDATE_NAME', payload: e.target.value })}
        /><br />
        <label>Email:</label><br />
        <input
          type="text"
          value={state.email}
          onChange={(e) => dispatch({ type: 'UPDATE_EMAIL', payload: e.target.value })}
        />
      </form>

      <h2>Thông tin người dùng:</h2>
      <p>Tên: {state.name || '(Chưa nhập)'}</p>
      <p>Email: {state.email || '(Chưa nhập)'}</p>
    </div>
  );
}