import { useEffect, useState } from "react";
import RestCard from "./RestCard";
import Shimmer from "./Shimmer";
import Mind from "./Mind";
import RestaurantChain from "./RestaurantChain";

export default function Restaurant(){
   
    const [RestData, setRestData] = useState([])

    useEffect(()=>{
    
     async function fetchData() {
        
        const proxyServer = "https://cors-anywhere.herokuapp.com/"
        const swiggyAPI = "https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.7040592&lng=77.10249019999999&is-seo-homepage-enabled=true";
        const response = await fetch(proxyServer+swiggyAPI);
        const data = await response.json();
        setRestData(data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
     }

     fetchData();
    },[])

    // console.log(RestData);
    if(RestData.length==0)
       return <Shimmer></Shimmer>
       

    return (<>
        <div className="w-[80%] ml-30 mb-20">
        <Mind/>
       </div>
       
       
       
       <h1 className="font-extrabold text-[24px] leading-[26px] tracking-[-0.6px] mx-30 text-[rgba(2,6,12,0.92)]">Restaurants with online food delivery in Delhi</h1>
        <div className="flex flex-wrap w-[80%] mx-auto mt-7 gap-5">
            
            {
                RestData.map((restInfo)=><RestCard key={restInfo?.info?.id} restInfo={restInfo}></RestCard>)
            }
       
        </div>
       
        </>
    )

}