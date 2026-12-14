
import { useLocation, useNavigate } from 'react-router-dom'

const StudentsDetails = () => {
  const location = useLocation()
  const navigate = useNavigate()
   const {name,age} = location.state || {};
 return (
    <div>
      <h2>Welcome Students</h2>
       <h2>Students Registered {name} - {age} years old</h2>
    </div>
  )
}

export default StudentsDetails