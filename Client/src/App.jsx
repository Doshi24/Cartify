import './App.css'
import AuthCard from './Components/AuthCard'
import AuthContextProvider from './Context/AuthCard/AuthContextProvider'
import ProductList from './Components/ProductList';
import ProductContextProvider from './Context/Products/ProductContextProvider';
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <AuthContextProvider>
      <ProductContextProvider>
        <Routes>
          <Route path="/" element={<AuthCard />} />        {/* signup/login */}
          <Route path="/getproducts" element={<ProductList />} /> 
        </Routes>
      </ProductContextProvider>
    </AuthContextProvider>
  )
}

export default App
