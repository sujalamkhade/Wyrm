import { useEffect, useState } from "react"
import {useAuth} from "../context/useAuth"

export default function Profileheader(){
    const {token} = useAuth(); 

    const[profile, setProfile] = useState({
        full_name : "",
        username: "",
        bio: ""
    });

    const[error,setError] = useState("");
    const[expanded, setExpanded] = useState(false);

    useEffect(()=>{
        if(!token) return;
        fetch("http://localhost:3000/users/me",{
            headers:{
                Authorization: `Bearer ${token}`
            }
        })
        .then(res => res.json())
        .then(data => {
            setProfile({
                username: data.username || "",
                full_name : data.full_name || "",
                bio: data.bio || ""       
            })
             console.log(data)
        })
        .catch(err => console.error(err))
    },[token]);

    return(
        <>
        <div className="flex mt-6 justify-center align-center">
        
        <div className="w-32 h-32 rounded-[50%] bg-gray-500"></div>
        </div>

        <div className="flex flex-col items-center">
        <p className="font-bold text-2xl">{profile.username}</p>
        <p>{profile.full_name}</p>
        </div>

        <div className="flex mt-5 justify-around align-center">

        <div className="w-25 h-25 bg-gray-300 rounded flex flex-col justify-center items-center">
        <p>4</p>
        <p>Posts</p>
        </div>
        
        <div className="w-25 h-25 bg-gray-300 rounded flex flex-col justify-center items-center">
        <p>49</p>
        <p>Friends</p>
        </div>

        </div>

        <div className="flex mt-5  justify-center align-center pr-6 pl-6">
        <p>
            {expanded ? profile.bio : profile.bio.slice(0,350) + "..."}
        </p>
        </div>
        <button className="ml-5 text-blue-400" onClick={()=> setExpanded(!expanded)}>
            {expanded ? "Show less" : "Read more"}
        </button>

        </>
    )
}