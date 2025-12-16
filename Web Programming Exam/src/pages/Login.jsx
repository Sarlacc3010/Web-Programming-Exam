import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [user, setUser] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (user && password) {
      localStorage.setItem('auth', 'true')
      navigate('/home')
    }
  }

  return (
    <div style={{ padding: 40 }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Usuario" value={user} onChange={e => setUser(e.target.value)} />
        <br /><br />
        <input type="password" placeholder="Contraseña" value={password} onChange={e => setPassword(e.target.value)} />
        <br /><br />
        <button type="submit">Ingresar</button>
      </form>
    </div>
  )
}
