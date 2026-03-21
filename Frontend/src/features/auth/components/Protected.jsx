import {useAuth} from '../hooks/useAuth.js'
import {Navigate} from 'react-router'
import React from 'react'

const Protected = ({children}) => {
    const {loading, user} = useAuth()
    const navigate = useNavigate()

    if(loading){
        return (<main></main>)
    }

    if(!user){
        return <Navigate to="/login" />
    }

    return children
}