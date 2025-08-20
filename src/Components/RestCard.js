import { Link } from "react-router"
export default function RestCard({restInfo}){
   
    
    return (
        <Link to ={"/city/delhi/"+restInfo?.info?.id}>
        <div className="max-w-[280px] mb-20 transform transition duration-200 hover:scale-95"> 
        <img className="w-70 h-45 object-cover rounded-xl" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+restInfo?.info?.cloudinaryImageId}></img>
        <div className="w-[95%] mx-auto mt-3"> 
       <div className="font-bold text-xl">{restInfo?.info?.name}</div>
        <div className="flex items-center gap-2">
            <svg className="w-4 h-4" viewBox="0 0 24 24">
     <circle cx="12" cy="12" r="12" className="fill-green-800" />
     <path d="M12 .587l3.668 7.431L23.5 9.748l-5.75 5.602L19.335 24
                 12 20.013 4.665 24l1.585-8.65L.5 9.748l7.832-1.73L12 .587z"
             className="fill-white" />
          </svg>
            <div className="text-lg">{restInfo?.info?.avgRating}</div>
             <span className="text-lg font-semibold">{restInfo?.info?.sla?.slaString}</span>
             
        </div>
        <div className="text-gray-600 text-xl mt-1  h-7 overflow-hidden">{restInfo?.info?.cuisines.join("  ")}</div>
                    <div className="text-lg text-gray-600 ">{restInfo?.info?.areaName}</div>
        </div>
        </div>
        </Link>
    )
}