import Profileheader from "../components/Profileheader"
import Profilepost from "../components/Profileposts"
import { useNavigate } from "react-router-dom"


export default function Profile(){
    const navigate=useNavigate()
    return(
        <>
        <div onClick={()=>navigate("/edit-profile")} className="bg-blue-400 flex justify-center cursor-pointer">
            <p className="bg-blue-400 text-md p-1">Complete your profile</p>
        </div>
        <Profileheader/>
        <Profilepost/>
        </>
    )
}