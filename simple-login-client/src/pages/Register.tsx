import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

function Register() {

    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");


    const isValidEmail = 
    (email:string)=> {
        return /\S+@\S+\.\S+/.test(email);
    }

    const handelRegister = async () =>
    {
        setError("");
        setSuccess("");

        if(isValidEmail(email))
        {
            setError("Enter a valid email");
            return;
        }

        if(password.length < 6)
        {
            setError( "Password must be at least 6 characters");
            return;
        }

        if(!username || !email || !password)
        {
            setError("All fields are required");
            return;
        }

        try {

            const response = 
            await api.post(
                "/auth/register",
                {
                    username,
                    email,
                    password
                }
            );

            console.log(response.data);

            alert("Registration successful")

            navigate("/login");
        }
        catch(error:any)
        {
            if(error.response)
            {
                setError(error.response.data.message);
            }
            else
            {
                setError("Something went wrong");
            }
        }
        
    };

    return (
        <div>
            <h1>Register</h1>

            {error && <p>{error}</p>}
            {success && <p>{success}</p>}

            <input 
                placeholder="Username"
                value={username}
                onChange={
                    e => setUsername(e.target.value)
                }
            />

            <br />

            <input 
                placeholder="Email"
                value={email}
                onChange={
                    e => setEmail(e.target.value)
                }
            />

            <br />

            <input 
                placeholder="Password"
                value={password}
                onChange={
                    e => setPassword(e.target.value)
                }
            />

            <br />

            <button onClick={handelRegister} >Register</button>

        </div>
    );

}

export default Register;;