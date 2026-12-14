import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import './App.css'
import Form from './components/Form'
import StudentsDetails from './components/StudentsDetails'

function App() {
  

  return (
    <>

      <BrowserRouter>
      
        
        <Link to="/">form  |</Link>
        <Link to="/students">StudentsDetails</Link>

        
       <Routes>
        <Route path='/' element={<Form />}/>
        <Route path='/students' element={<StudentsDetails />} />
       </Routes>


      </BrowserRouter>
    </>
  )
}

export default App
