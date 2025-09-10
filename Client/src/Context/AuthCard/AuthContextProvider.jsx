import React, { useState } from "react";
import AuthContext from "./AuthConext.js";
import url from "../../config.js";

function AuthContextProvider({children}){
    const [user , setuser] = useState("")
    const [token , settoken] = useState("")

// api call for siginup     
const siginup = async ({ email, password, repassowrd , Name}) => {
  const result = await fetch(`${url}/api/auth/siginup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, repassowrd, Name }),
  });

    const data = await result.json();
    if (data.status === "success") {
      alert(data.message);
      return true; 
    } else {
      alert(data.message || "Signup failed");
      return false;
    }

    // return login(email , password)
}
// api call for login 
const login = async(email , password , Name) =>{
    const result = await fetch(`${url}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password , Name}),
  });
    const data = await result.json()
    if (data.status !== "success") {
      alert(data.message || "Login failed");
      return false; // stop further execution
    }

    const loggedInUser = {
      id: data.user.id,
      email: data.user.email,
      Name: data.user.Name,
      accessToken: data.accessToken,
      refreshToken: data.refreshToken
    };

    setuser(loggedInUser);
    settoken(data.accessToken);
    localStorage.setItem("user", JSON.stringify(loggedInUser));

    console.log("User saved to localStorage:", localStorage.getItem("user"));
    return true;
};


// api call for logout
const logout  = ()=>{
    setuser(null)
    settoken(null)
} 

    return(
        <AuthContext.Provider value={{login, siginup, user, token}}>
            {children}
        </AuthContext.Provider>
    )
}
export default AuthContextProvider