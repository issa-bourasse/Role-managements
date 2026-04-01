import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Courses from './pages/Courses'

function App() {

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<h1>Home</h1>} />
      <Route path='/login' element={<Login />} />
      <Route path='/register' element={<Register />} />
      <Route path='/dashboard' element={<Dashboard />} />
      <Route path='/courses' element={<Courses />} />
      <Route path='*' element={<h1>Not Found</h1>} />


    </Routes>
    </BrowserRouter>
    
    </>
  )
}

export default App
