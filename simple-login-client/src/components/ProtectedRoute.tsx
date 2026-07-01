import { Navigate} from "react-router-dom";
import { jwtDecode } from "jwt-decode";

interface Props {
    children: React.ReactNode;
}

interface TokenPayload {
    exp: number;
}

function ProtectedRoute({children}:Props)
{
    const token = localStorage.getItem("token");

    if(!token)
    {
        return <Navigate to="/login" />
    }

    try {
        
        const decoded = jwtDecode<TokenPayload>(token);
        const currentTime = Date.now() / 1000;

        if (decoded.exp < currentTime){

            localStorage.removeItem("token");
            localStorage.removeItem("username")

            return <Navigate to="/login" />
        }
    }

    catch(error)
    {
        localStorage.removeItem("token")

        return <Navigate to="/login" />
    }

    return <>{children}</>;
}

export default ProtectedRoute;