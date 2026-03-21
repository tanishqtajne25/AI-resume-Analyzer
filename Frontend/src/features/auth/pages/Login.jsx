import React, { use } from 'react'
import {Link, useNavigate} from 'react-router'
import { useState } from 'react'
import "../auth.form.scss"
import { useAuth } from '../hooks/useAuth.js'

export const Login = () => {
    const {loading, handleLogin} = useAuth()
    const navigate = useNavigate();

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const handleSubmit = async (e) => { // e is for event object, 
        e.preventDefault() // prevent the default form submission behavior, which would cause a page reload
        await handleLogin({email, password})
        navigate("/") // After the login process is complete, the navigate function is called with the argument "/" to redirect the user to the home page. This allows the user to see the home page after successfully logging in.
    }

    if(loading){
        return (<main><h1>Loading...</h1></main>)
    }

  return (
    <main>
        <div className="form-container">
            <h1>Login</h1>

            <form onSubmit={handleSubmit}>

                <div className="input-group">
                    <label htmlFor="email">Email</label>
                    <input
                    onChange={(e) => setEmail(e.target.value)} // This onChange handler updates the email state variable whenever the user types in the email input field. It takes the event object (e) as an argument and sets the email state to the current value of the input field (e.target.value). without this handler, the email state would not be updated and the login function would not receive the correct email value when the form is submitted.
                     type="email" id="email" name="email" placeholder='Enter Email Address' />
                </div>
                <div className='input-group'>
                    <label htmlFor="password">Password</label>
                    <input
                    onChange={(e) => setPassword(e.target.value)}
                     type="password" id="password" name="password" placeholder='Enter Password' />
                </div>

                <button className='button primary-button'>Login</button>

            </form>

            <p>Don't have an account? <Link to="/register">Register</Link> </p>
        </div>
    </main>
  )
}

export default Login