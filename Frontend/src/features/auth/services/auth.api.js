import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000/api/auth",
    withCredentials: true
})

export async function register({useername, email, password}) {
    try {
        const response = await axios.post('http://localhost:3000/api/auth/register', {
            username, email, password
        }, {
            withCredentials: true
        })

        return response.data

    } catch (err) {
        console.log(err)
    }

}

export async function login({email, password}) {
    try {
        const response = await axios.post("http://localhost:3000/api/auth/login", {
            email, password
        }, { withCredentials: true }) // withCredentials: true is used to include cookies in the request, which is important for maintaining user sessions after login.

        return response.data

    } catch (err) {
        console.log(err)
    }
}

export async function logout() {
    try {
        const response = await axios.get("http://localhost:3000/api/auth/logout", { withCredentials: true })
        return response.data
    } catch (err) {
        console.log(err)
    }
}

export async function getMe(){
    try {
        const response = await axios.get("http://localhost:3000/api/auth/me", { withCredentials: true })
        return response.data;
    }catch (err) {
        console.log(err)
    }
}