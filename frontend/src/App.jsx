import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes, Link } from 'react-router-dom'
import axios from 'axios'
import GetData from './GetData'
import Login from './Login'
import Home from './Home'

function App() {
  const [file, setFile] = useState(null)
  const [uploadMessage, setUploadMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleFileChange = (e) => {
    setFile(e.target.files[0])
  }

  const handleFileUpload = async (e) => {
    e.preventDefault()
    
    if (!file) {
      setUploadMessage('Please select a file')
      return
    }

    const formData = new FormData()
    formData.append('file', file)

    try {
      setLoading(true)
      const response = await axios.post('http://localhost:9000/upload-file', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      setUploadMessage(response.data)
      setFile(null)
    } catch (error) {
      setUploadMessage('Error uploading file: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <BrowserRouter>
      <div>
        <nav style={{ 
          padding: '15px', 
          backgroundColor: '#333', 
          display: 'flex', 
          gap: '20px',
          marginBottom: '20px'
        }}>
          <Link to="/" style={{ color: 'white', textDecoration: 'none', fontSize: '16px' }}>Home</Link>
          <Link to="/login" style={{ color: 'white', textDecoration: 'none', fontSize: '16px' }}>Login</Link>
          <Link to="/get-data" style={{ color: 'white', textDecoration: 'none', fontSize: '16px' }}>Get Data</Link>
          <Link to="/upload-file" style={{ color: 'white', textDecoration: 'none', fontSize: '16px' }}>Upload File</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/get-data" element={<GetData />} />
          <Route 
            path="/upload-file" 
            element={
              <div style={{ padding: '20px', maxWidth: '500px', margin: '0 auto' }}>
                <h2>Upload File</h2>
                <form onSubmit={handleFileUpload}>
                  <input 
                    type="file" 
                    onChange={handleFileChange}
                    accept=".jpg,.jpeg,.png"
                    style={{ marginBottom: '10px' }}
                  />
                  <button 
                    type="submit" 
                    disabled={loading}
                    style={{
                      padding: '10px 20px',
                      backgroundColor: '#007bff',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: loading ? 'not-allowed' : 'pointer'
                    }}
                  >
                    {loading ? 'Uploading...' : 'Upload'}
                  </button>
                </form>
                {uploadMessage && <p style={{ marginTop: '10px' }}>{uploadMessage}</p>}
              </div>
            } 
          />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
