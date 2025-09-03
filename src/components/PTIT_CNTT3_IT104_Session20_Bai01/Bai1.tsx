import React, { useState } from 'react'

export default function Bai1() {
    const [text,setText] = useState('')
  return (
    <div>
      <h2>Kiểm tra độ dài chuỗi nhập vào</h2>
      <input type="text" 
      value={text}
      onChange={(e) => setText(e.target.value)}/>
      {text.length>5 && <p>Chuoi nhap vao dai hon 5</p>}

    </div>
  )
}
