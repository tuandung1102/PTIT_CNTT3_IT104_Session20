import React, { useState, useEffect, useRef } from 'react';

export default function Bai4() {
  const [name, setName] = useState('');

  useEffect(() => {
    document.title = name ? `${name}` : 'Trang web của bạn';
  }, [name]);

  return (
    <div>
      <h2>Chào mừng bạn đến với trang của chúng tôi</h2>
      <input
        type="text"
        placeholder="Nhập tên của bạn"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br />
      <p>Tiêu đề trang sẽ thay đổi khi bạn nhập tên vào trường trên</p>
    </div>
  );
}