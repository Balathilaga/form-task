import React, { useState } from 'react'
import {useNavigate } from 'react-router-dom'

const Form = () => {
    const [name,setName] = useState("")
    const [age,setAge] =useState("")
    const [email,setEmail] =useState("")
    const [password,setPassword]=useState("")
    const [dob,setDob] =useState()

    const navigate =useNavigate()

    const onhandleSubmit =(e) =>{
       e.preventDefault()
       console.log(e);

      if(name !== "" && age !== "" && email !== "" && password !== "" && dob !== ""){
        navigate("/students",{
          state :{
            name,age,email,password,dob
          }
        })
      }
      else{
        alert("Please fill all the fields")
      }
    }
  return (
    <div className='registration-container'>
           <h2>REGISTRATION FORM</h2>
           <form onSubmit={onhandleSubmit}>
        <label>Name  </label> 
        <input type="text" value={name} onChange={(e)=>setName(e.target.value)} 
        placeholder='Enter your name'/> <br />

       <label>Age  </label> 
       <input type="number" value={age} onChange={(e)=>setAge(e.target.value)}
       placeholder='Enter your age' /> <br />

       <label>Email  </label> 
       <input type="text" value={email} onChange={(e)=>setEmail(e.target.value)}
       placeholder='Enter your Email' /> <br />

       <label>PassWord  </label> 
       <input type="text" value={password} onChange={(e)=>setPassword(e.target.value)}
       placeholder='Enter your Password' /> <br />

       <label>DateOfBirth  </label> 
       <input type="date" value={dob} onChange={(e)=>setDob(e.target.value)}
       placeholder='Enter your DateOfBirth' /> <br />

       <button type='submit'>submit</button>
   
     </form>

   

    </div>
  )
}

export default Form