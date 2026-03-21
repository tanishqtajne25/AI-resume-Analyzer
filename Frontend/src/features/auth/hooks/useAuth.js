// This file defines a custom hook called useAuth that provides authentication-related functionality to components in the application. It uses the AuthContext to access and manage the user's authentication state, including the user object and loading state. The handleLogin function is responsible for handling the login process by calling the login function from the auth.api.js service and updating the user state accordingly. The hook returns the user, setUser, loading, and setLoading values for use in components that need to access or modify the authentication state.

import {useContext, useEffect} from "react"
import { AuthContext } from "../auth.context.jsx"
import {login, register, logout, getMe} from "../services/auth.api.js"

export const useAuth = () => {
    const context = useContext(AuthContext)
    const {user, setUser, loading, setLoading} = context;

    const handleLogin = async ({email, password}) => { // This function is responsible for handling the login process. It takes the user's email and password as arguments from the frontend, sets the loading state to true, and then calls the login function from the auth.api.js service. If the login is successful, it updates the user state with the returned user data and sets loading to false.
        setLoading(true) // Set loading to true to indicate that the login process is in progress. It is declared in the AuthProvider component in auth.context.jsx and is used to manage the loading state of authentication-related operations. When set to true, it can be used to show a loading spinner or disable form inputs to prevent multiple submissions while the login request is being processed.
        try{
            const data = await login({email, password}) // Call the login function from the auth.api.js service, passing the email and password as arguments. This function sends a POST request to the backend API to authenticate the user. If the login is successful, it returns the user data, which is then stored in the data variable.
            setUser(data.user) // Update the user state with the returned user data from the login function. This allows the application to keep track of the authenticated user's information and use it throughout the app, such as displaying the user's name or checking if the user is logged in.
        } catch(err) {
            console.log(err)
        } finally {
            setLoading(false) // Set loading to false after the login process is complete, regardless of whether it was successful or if an error occurred. This ensures that the loading state is properly updated and can be used to hide any loading indicators or re-enable form inputs.
        }
    }

    const handleRegister = async ({username, email, password}) => { // This function is responsible for handling the registration process. It takes the user's username, email, and password as arguments from the frontend, sets the loading state to true, and then calls the register function from the auth.api.js service. If the registration is successful, it updates the user state with the returned user data and sets loading to false.
        setLoading(true)
        try {
            const data = await register({username, email, password})
            setUser(data.user)
        } catch (err) {
            console.log(err)
        } finally {
            setLoading(false)
        }
    }

    const handleLogout = async () => { // This function is responsible for handling the logout process. It calls the logout function from the auth.api.js service to log the user out and then sets the user state to null to indicate that there is no authenticated user.
        setLoading(true)
        try {
            const data = await logout()
            setUser(null)
        } catch (err) {
            console.log(err)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        const data = async () => {
            const data = await getMe();
            setUser(data);
            setLoading(false);
        };
        data();
    }, []);

    return {user, loading, handleLogin, handleRegister, handleLogout}

}
