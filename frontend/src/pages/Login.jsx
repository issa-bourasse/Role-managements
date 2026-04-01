import{useState} from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate()

    const login = async(e)=>{
        e.preventDefault()
        const res = await axios.post('http://localhost:5000/auth/login',{email,password})
        localStorage.setItem('token',res.data.token)
        localStorage.setItem('user',JSON.stringify(res.data.user))
        navigate('/dashboard')
    }


  return (
    <>
    <h1>Login</h1>
    <input type="email" placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)} />
    <input type="password" placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)} />
    <button onClick={login}>Login</button>
    </>
  )
}

export default Login