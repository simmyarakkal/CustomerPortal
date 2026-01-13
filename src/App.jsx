import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import CustRegistration from './pages/CustRegistration'
import History from './pages/History'
import Pfn from './pages/Pfn'
function App() {
  const [count, setCount] = useState(0)
 
  return (
    <>
    <Routes>
     <  Route path='/' element={<LandingPage/>} />
<  Route path='/registration' element={<CustRegistration/>} />
<  Route path='/history' element={<History/>} />
<  Route path='/*' element={<Pfn/>}/>
    </Routes>
    
    </>
  )
}

export default App
