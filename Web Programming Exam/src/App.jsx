import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Home from './pages/Home'

const isAuthenticated = () => localStorage.getItem('auth') === 'true'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route
        path="/home"
        element={isAuthenticated() ? <Home /> : <Navigate to="/" />}
      />
    </Routes>
  )
}
