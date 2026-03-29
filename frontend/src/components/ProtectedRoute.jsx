import {Navigate} from 'react-router-dom';
import {useAuth} from "../context/useAuth"

export default function ProtectedRoutes({children}){
    const {token, loading} = useAuth();

     if(loading){
        return null;
    }
    if(!token){
        return <Navigate to="/login" />
    }
    return children;
}