export default function Profilepage(){
return(
    <>
    
    <div className="bg-pink-400 w-full h-screen flex justify-center">
        <div className="bg-white h-60 w-[90%] flex items-center px-4 mt-6 gap-4 rounded-2xl">
                  {/* LEFT CONTENT */}
            <div className="h-56 bg-gray-500 w-[22%] rounded-2xl"></div>
                  {/* RIGHT CONTENT */}
            <div className="flex-1 h-full flex flex-col gap-2.5 mt-4.5">
                <div className="flex justify-between">
                    <p>Book Title</p>
                    <p>⭐⭐⭐⭐⭐</p>
                </div>
            <p>Author</p>
            <p>Review</p>
         </div>

        </div>
    </div>
    </>
)
}