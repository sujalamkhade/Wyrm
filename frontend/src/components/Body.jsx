import { Link, useNavigate } from "react-router-dom"
export default function Body(){

    const navigate = useNavigate();
    return(
        <>
        <div className="flex">
        <div className="flex-1 h-[400px] bg-blue-300 flex items-center justify-center">
            <div className='flex flex-col'>
        <p className="font-semibold text-xl">This has the title</p>
        <p className="text-[14px] font-light">This is a platform where you can write reviews about book's,<br/>store your log's and reading history</p>
        <div className="flex gap-5 mt-3">
            <button onClick={()=> navigate("/signup")} className="bg-green-500 font-semibold text-white py-2 px-4 rounded border-2">Signup</button>
            <button onClick={()=> navigate("/login")} className="bg-red-500 font-semibold text-white py-2 px-4 rounded border-2">Login</button>
        </div>
        </div>
        </div>

        <div className="flex-1 bg-yellow-300 h-[400px] flex items-center justify-center">
            <h1>There is a image here</h1>
        </div>
        </div>
        </>
    )
}