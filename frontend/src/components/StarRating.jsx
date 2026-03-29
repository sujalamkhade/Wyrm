export default function StarRating({value, onChange}) {
    return(
        <div className="flex gap-1">
        {[1,2,3,4,5].map((star)=>(
            <span
            key={star}
            onClick={()=> onChange(star)}
            className={`cursor-pointer ttext-2xl ${
                star <= value ? "text-yellow-400" : "text-gray-400"
                }`}>
                    ★
            </span>
        ))}
        </div>
    )
}