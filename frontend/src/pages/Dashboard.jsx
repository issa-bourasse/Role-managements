import {useEffect} from 'react'
import { useNavigate } from 'react-router-dom'

function Dashboard() {
    const user = JSON.parse(localStorage.getItem('user'))
    const navigate = useNavigate()

    useEffect(()=>{
        if(!user){
            navigate('/login')
        }
    }, [])
  return (
    <>
    <h1>Dashboard</h1>
    <h2>Welcome {user?.name}</h2>
    {user?.role==='student'&& (
        <div>
        <p>You are a student. You can view courses.</p>
        <button onClick={()=>navigate("/courses")}>View Courses</button>
        </div>
    )}
    {user?.role==='instructor'&& (
        <div>
        <p>You are an instructor. You can create courses.</p>   
        <button onClick={()=>navigate("/courses")}>View Courses</button>
        </div>
    )}
    {user?.role==='admin'&& (
        <div>
        <p>You are an admin. You can manage users and courses.</p>
        <button onClick={()=>navigate("/courses")}>View Courses</button>
        </div>
    )}
    </>
  )
}

export default Dashboard