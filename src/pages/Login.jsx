import React, { useState } from 'react'

function Login({ setUser }) {
  const [name, setName] = useState('')

  const handleLogin = () => {
    if (name.trim() === '') {
      alert('Please enter your name')
      return
    }
    setUser(name)
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Welcome</h2>
        <p>Login to Continue</p>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  )
}

export default Login