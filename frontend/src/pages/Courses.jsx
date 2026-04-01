import {useEffect,useState} from 'react'
import axios from 'axios'

function Courses() {
    const [courses, setCourses] = useState([])
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')


    const user = JSON.parse(localStorage.getItem('user'))
    const token = localStorage.getItem('token')

    useEffect(()=>{
        axios.get('http://localhost:5000/courses')
        .then(res=>setCourses(res.data.courses))
    }, [courses])

    const createCourse = async()=>{
        await axios.post('http://localhost:5000/courses',{title,description},{
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        alert('Course created')
    }

    const enrollCourse = async(id)=>{
        await axios.post(`http://localhost:5000/courses/enroll/${id}`,{},{
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        alert('Enrolled in course')
    }

  return (
    <>
    <h1>Courses</h1>
    {user?.role==='instructor'&& (
        <div>
        <h2>Create Course</h2>
        <input type="text" placeholder="Title" value={title} onChange={(e)=>setTitle(e.target.value)}/>
        <input type="text" placeholder="Description" value={description} onChange={(e)=>setDescription(e.target.value)}/>
        <button onClick={createCourse}>Create Course</button>
        </div>
    )}
    <h2>Available Courses</h2>
    <ul>
        {courses.map(course=>(
            <li key={course._id}>
                {course.title} - {course.description}
                {user?.role==='student'&& (
                    <button onClick={()=>enrollCourse(course._id)}>Enroll</button>
                )}
            </li>
        ))}
    </ul>
    </>
  )
}

export default Courses