import{useState} from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Register() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate()

    const register = async(e)=>{
        e.preventDefault()
        await axios.post('http://localhost:5000/auth/register',{name,email,password},{
    
        });
        navigate('/login')
    }


  return (
    <>
    <h1>Register</h1>
    <input type="text" placeholder='Name' value={name} onChange={(e) => setName(e.target.value)} />
    <input type="email" placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)} />
    <input type="password" placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)} />
    <button onClick={register}>Register</button>
    </>
  )
}

export default Register