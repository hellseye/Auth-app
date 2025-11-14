import { useState } from 'react'
import './App.css'

function App() {
  const handlesubmit = async (e) =>{
    e.preventDefault();

    const formData = new FormData(e.target);
    const username = formData.get("username");
    const password = formData.get("password");

    console.log(username);
    console.log(password);
    const respond = await fetch("http://localhost:5500", {
      method: "POST",
      body: JSON.stringify({ username, password }),
      headers: {
          "Content-Type": "application/json"
        },
    })
    console.log("form submitted");
  }

  return (
    <>
      <form className='form' action="" onSubmit={handlesubmit}>
        <div className='login'>
          <h2 className='login-title'>Login</h2>
          <div>
            <label htmlFor="username">Username</label>
            <input type="text" name="username" id="username" placeholder='Enter Username' required /><br/>
            <label htmlFor="password">Password</label>
            <input type="password" name="password" id="password" placeholder='Password' required/><br/>
            <button type='submit'>Sign in</button>
          </div>
          <p>Don't have account?<a href="#">Sign up</a></p>
        </div>
      </form>
    </>
  )
}

export default App
