import {Routes, Route } from "react-router-dom";
import Dashboard from "./pages/dashboard";
import './App.css'
import { Button } from './components/ui/button'
import { Navbar } from './components/ui/Navbar';
import Login from './pages/Login'

function App() {
  return (
  
<main>
  <Navbar/>
  <Routes>
    <Route path="/" element={<Login/>} />
    <Route path="/login" element={<Login/>} />
    <Route path="/dashboard" element={<Dashboard/>} />
  </Routes>
</main>

   
  )
  
}

export default App;