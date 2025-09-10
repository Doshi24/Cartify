import React, { useContext, useState } from "react";
import AuthContext from "../Context/AuthCard/AuthConext.js";

function AuthCard() {
  const {siginup , login} = useContext(AuthContext)

  const [isLogin, setIsLogin] = useState(false);
  const [formdata , setformdata] = useState({
    Name: "",
    email : "",
    password : "",
    repassowrd : ""
  })

const handlechange = (e)=>{
setformdata({...formdata, [e.target.name]: e.target.value})
}
// function called from context and givien emial and password value
  const handleSubmit = async (e) =>{
    e.preventDefault()
    if(isLogin){
      login(formdata.email, formdata.password, formdata.Name)
    } else{
      const success = await siginup(formdata) 
      if(success) {
        alert("siginup successful pls login !!!")
        setIsLogin(true)
        setformdata({ Name: "", email: "", password: "", repassowrd: "" });
      }
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-96">
        <h1 className="text-3xl font-bold text-center text-indigo-600 mb-2">
          Cartify
        </h1>
        <p className="text-gray-500 text-center mb-6">
          {isLogin
            ? "Welcome back! Please login to your account."
            : "Create a new account to get started."}
        </p>

        {/* Toggle buttons */}
        <div className="flex mb-6 bg-gray-100 rounded-lg overflow-hidden">
          <button
            className={`w-1/2 py-2 font-medium ${
              isLogin ? "bg-indigo-600 text-white" : "text-gray-600"
            }`}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
          <button
            className={`w-1/2 py-2 font-medium ${
              !isLogin ? "bg-indigo-600 text-white" : "text-gray-600"
            }`}
            onClick={() => setIsLogin(false)}
          >
            Sign Up
          </button>
        </div>

        {/* Form */}
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Name
            </label>
            <input
              type="Name"
              name="Name"
              placeholder="Enter your Name"
              value={formdata.Name}
              onChange={handlechange}
              className="mt-1 w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formdata.email}
              onChange={handlechange}
              className="mt-1 w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formdata.password}
              onChange={handlechange}
              className="mt-1 w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
            />
          </div>

          {!isLogin && (
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Confirm Password
              </label>
              <input
                type="password"
                name= "repassowrd"
                placeholder="Confirm your password"
                value={formdata.repassowrd}
                onChange={handlechange}
                className="mt-1 w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
              />
            </div>
          )}

          <button className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition"
          onClick={handleSubmit}
          >
            {isLogin ? "Login" : "Create Account"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AuthCard;
