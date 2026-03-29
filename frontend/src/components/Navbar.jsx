import { Link } from "react-router-dom";
import {useAuth} from "../context/useAuth"
import {useNavigate} from "react-router-dom";

export default function Navbar(){
    const navigate = useNavigate();
    const {token, logout} =useAuth();

    
    return(
        <nav className="flex justify-between bg-red-500 p-4 font-semibold">
            <div>
                <h1>Wyrm</h1>
            </div>
            <div className="flex space-x-4">
             <button onClick={()=> navigate("/home")}>Home</button>
              {!token ? (
                 <>
                <button onClick={() => navigate("/login")}>Login</button>
                <button onClick={() => navigate("/signup")}>Signup</button>
            </>) : (
        <>
            <button onClick={() => navigate("/profile")}>Profile</button>
            <button onClick={logout}>Logout</button>
        </>
        )}

        </div>
        </nav>
    )
}