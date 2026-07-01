
import { useNavigate } from "react-router-dom";

function Dashboard() {
    const username = localStorage.getItem("username");
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("username");
        navigate("/login");
    };

    return (
        <div>
             <h1> Dashboard </h1>
                <h2> Welcome {username} </h2>
                <button onClick={handleLogout}>Logout</button>
        </div>
    )
}

export default Dashboard;