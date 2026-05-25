// Todo App — Login + Todo UI
import { useState } from 'react'

const API_BASE = '/tasks'
const VALID_USER = 'admin'
const VALID_PASS = 'admin'

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (username === VALID_USER && password === VALID_PASS) {
      setIsLoggedIn(true)
      setError('')
    } else {
      setError('Credenciales incorrectas')
    }
  }

  function handleLogout() {
    setIsLoggedIn(false)
    setUsername('')
    setPassword('')
    setError('')
  }

  if (!isLoggedIn) {
    return (
      <div style={{ maxWidth: 300, margin: '100px auto' }}>
        <h1>Login</h1>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Usuario</label>
            <br />
            <input
              type="text"
              value={username}
              onChange={(e) => { setUsername(e.target.value); setError('') }}
            />
          </div>
          <div style={{ marginTop: 8 }}>
            <label>Contraseña</label>
            <br />
            <input
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError('') }}
            />
          </div>
          {error && <p style={{ color: 'red' }}>{error}</p>}
          <button type="submit" style={{ marginTop: 12 }}>Entrar</button>
        </form>
      </div>
    )
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Todo App</h1>
        <button onClick={handleLogout}>Logout</button>
      </div>
      <p>Subagent is building this...</p>
    </div>
  )
}
