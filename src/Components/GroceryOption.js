// import { GrocerygridCard } from '../utlis/Grocery'
// import GroceryCard from './GroceryCard'

// export default function GroceryOption(){
//               return(
//               <div className="mt-20 w-[80%] container mx-auto">
//             <h1 className='text-2xl font-bold'> Shop Groceries on instamart</h1>
//             <div className=" container mx-auto flex flex-nowrap overflow-x-auto scrollbar-hide gap-3 mt-5" >
//               {
//                 GrocerygridCard.map((foodData)=><GroceryCard key={foodData.id} foodData={foodData}></GroceryCard>)            
//               }
//                </div>
//                </div>
//               )
// }

import { useRef } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { GrocerygridCard } from "../utlis/Grocery";
import GroceryCard from "./GroceryCard";

export default function GroceryOption() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -300 : 300,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="mt-20 w-[80%] container mx-auto">
      {/* Heading + Arrows */}
      <div className="flex justify-between items-center mb-5">
        <h1 className="text-2xl font-bold">Shop Groceries on Instamart</h1>
        <div className="flex gap-2">
          <button
            onClick={() => scroll("left")}
            className="bg-gray-200 hover:bg-gray-300 rounded-full p-2 shadow"
          >
            <FiChevronLeft size={22} />
          </button>
          <button
            onClick={() => scroll("right")}
            className="bg-gray-200 hover:bg-gray-300 rounded-full p-2 shadow"
          >
            <FiChevronRight size={22} />
          </button>
        </div>
      </div>

      {/* Cards */}
      <div
        ref={scrollRef}
        className="flex flex-nowrap overflow-x-auto scrollbar-hide gap-3 scroll-smooth"
      >
        {GrocerygridCard.map((foodData) => (
          <GroceryCard key={foodData.id} foodData={foodData} />
        ))}
      </div>
    </div>
  );
}
