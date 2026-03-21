import React, {useState} from 'react'
import {Link, useNavigate} from 'react-router' 
import { useAuth } from '../hooks/useAuth.js'
import "../auth.form.scss"


const Register = () => {
    const navigate = useNavigate(); // The useNavigate hook from react-router is used to programmatically navigate to different routes in the application. In this case, it will be used to redirect the user to the login page after successful registration.
    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const {loading, handleRegister} = useAuth() // The useAuth hook is imported from the auth/hooks/useAuth.js file and is used to access authentication-related functionality. It provides the loading state and the handleRegister function, which will be called when the user submits the registration form.

    const handleSubmit = async (e) => { // e is for event object, 
        e.preventDefault() // prevent the default form submission behavior, which would cause a page reload
        await handleRegister({username, email, password})
        navigate("/login") // After successful registration, redirect the user to the login page
    }

  return (
    <main>
        <div className="form-container">
            <h1>Register</h1>

            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <label htmlFor="username">Username</label>
                    <input 
                    onChange={(e) => setUsername(e.target.value)}
                    type="text" id="username" name="username" placeholder='Enter Username' />
                </div>
                <div className="input-group">
                    <label htmlFor="email">Email</label>
                    <input 
                    onChange={(e) => setEmail(e.target.value)}
                    type="email" id="email" name="email" placeholder='Enter Email Address' />
                </div>
                <div className='input-group'>
                    <label htmlFor="password">Password</label>
                    <input 
                    onChange={(e) => setPassword(e.target.value)}
                    type="password" id="password" name="password" placeholder='Enter Password' />
                </div>

                <button className='button primary-button'>Register</button>

            </form>

            <p>Already have an account? <Link to="/login">Login</Link> </p>
        </div>
    </main>
  )
}

export default Register