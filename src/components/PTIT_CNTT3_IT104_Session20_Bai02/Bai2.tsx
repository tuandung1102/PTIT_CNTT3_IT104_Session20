import React, { useState } from 'react'

export default function Bai2() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [submittedData, setSubmittedData] = useState(null)

    const handleSubmit = (e) => {
        e.preventDefault()
        setSubmittedData({ name, email })
    }

    return (
        <div>
            <h2>Thông tin người dùng</h2>
            <form onSubmit={handleSubmit}>
                <input 
                    type="text" 
                    placeholder='Nhập tên'
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                /><br />
                <input 
                    type="text" 
                    placeholder='Nhập email'
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                /><br />
                <button type="submit">Gửi</button>
            </form>
            
            {submittedData && (
                <div>
                    <p>Tên: {submittedData.name}</p>
                    <p>Email: {submittedData.email}</p>
                </div>
            )}
        </div>
    )
}