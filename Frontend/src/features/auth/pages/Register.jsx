import React from 'react'
import {Link, useNavigate} from 'react-router' 
import "../auth.form.scss"


const Register = () => {
    const navigate = useNavigate();

    const handleSubmit = (e) => { // e is for event object, 
        e.preventDefault() // prevent the default form submission behavior, which would cause a page reload
    }

  return (
    <main>
        <div className="form-container">
            <h1>Register</h1>

            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <label htmlFor="username">Username</label>
                    <input type="text" id="username" name="username" placeholder='Enter Username' />
                </div>
                <div className="input-group">
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" name="email" placeholder='Enter Email Address' />
                </div>
                <div className='input-group'>
                    <label htmlFor="password">Password</label>
                    <input type="password" id="password" name="password" placeholder='Enter Password' />
                </div>

                <button className='button primary-button'>Register</button>

            </form>

            <p>Already have an account? <Link to="/login">Login</Link> </p>
        </div>
    </main>
  )
}

export default Register