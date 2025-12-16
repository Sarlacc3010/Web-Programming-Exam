import { useNavigate } from 'react-router-dom'

export default function Navbar() {
  const navigate = useNavigate()

  const logout = () => {
    localStorage.removeItem('auth')
    navigate('/')
  }

  return (
    <nav style={{ padding: 10, background: '#222', color: '#fff' }}>
      <span>Star Wars App</span>
      <button style={{ marginLeft: 20 }} onClick={logout}>Logout</button>
    </nav>
  )
}
