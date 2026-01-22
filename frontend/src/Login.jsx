import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";

const Login = () => {
   const [username, setUsername] = useState('')
   const [password, setPassword] = useState('')
   const [message, setMessage] = useState('')

   const Fun = async() => {
    try {
      const result = await axios.get(`http://localhost:9000/get-data`)
      console.log(result.data)
      setMessage('Data fetched successfully')
    } catch(err) {
      setMessage('Error: ' + err.message)
    }
   }

   const Fun2 = async(e) => {
    e.preventDefault()
    try {
      const result = await axios.post(`http://localhost:9000/add-data`, {
        "name": username,
        "email": "user@example.com",
        "mobile": "1234567890",
        "age": 25
      })
      console.log(result.data)
      setMessage(result.data)
      setUsername('')
    } catch(err) {
      setMessage('Error: ' + err.message)
    }
   }

    return(
        <div style={{ padding: '20px', maxWidth: '500px', margin: '0 auto' }}>
            <h2>Login</h2>
            <form onSubmit={Fun2}>
              <input 
                type="text" 
                placeholder="Username" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={{ display: 'block', marginBottom: '10px', padding: '8px', width: '100%' }}
              />
              <input 
                type="password" 
                placeholder="Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ display: 'block', marginBottom: '10px', padding: '8px', width: '100%' }}
              />
              <button type="submit" style={{ marginRight: '10px', padding: '8px 16px' }}>Add Data</button>
              <button type="button" onClick={Fun} style={{ padding: '8px 16px' }}>Get All Data</button>
            </form>
            {message && <p style={{ marginTop: '10px', color: 'green' }}>{message}</p>}
        </div>
    )
}

export default Login;