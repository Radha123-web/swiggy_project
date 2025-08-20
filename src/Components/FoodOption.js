import info from "../utlis/FoodData"
import FoodCard from "./FoodCard"


export default function FoodOption(){
              return (
                <>
               <div className="w-[80%] container mx-auto flex flex-wrap mt-20 gap-3" >
              {
                info.map((foodData)=><FoodCard key={foodData.id} foodData={foodData}></FoodCard>)            
              }
               </div>
                </>            
              )
}