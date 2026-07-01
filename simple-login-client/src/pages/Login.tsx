import {useState} from "react";
import api from "../api/axios";
import { useNavigate} from "react-router-dom";
import {Link} from "react-router-dom";


function Login()
{

    const [email,setEmail]=useState("");

    const [password,setPassword]=useState("");

    const navigate = useNavigate();

    const handleLogin = async()=>{


        try{

          const response =
            await api.post(
                "/auth/login",
                {
                    email,
                    password
                }
            );

          const data = response.data;

          localStorage.setItem("token", data.token);

          localStorage.setItem("username", data.username);

          navigate("/dashboard");

          console.log(data);




        }

        catch(error){

        console.log(error);

        }


    }



    return (

    <div>

        <h1> Login </h1>

        <input

            placeholder="Email"

            onChange={
            e=>setEmail(e.target.value)
            }

        />

        <br />

        <input

            type="password"

            placeholder="Password"

            onChange={
            e=>setPassword(e.target.value)
            }

        />

        <br />

        <button onClick={handleLogin}> Login </button>

        <br />
        <Link to="/register">Create new account</Link>

    </div>

    )

}


export default Login;