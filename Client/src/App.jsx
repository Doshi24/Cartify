import './App.css'
import AuthCard from './Components/AuthCard'
import AuthContextProvider from './Context/AuthCard/AuthContextProvider'
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <AuthContextProvider>
    {/* <AuthCard /> */}
    <Routes>
      <Route path="/" element={<AuthCard />} />        {/* signup/login */}
      {/* <Route path="/dashboard" element={<Dashboard />} />  protected page */}
    </Routes>
    </AuthContextProvider>
  )
}

export default App
