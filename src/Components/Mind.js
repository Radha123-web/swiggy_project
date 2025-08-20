// import { useEffect, useState } from "react";
// import MindCard from "./MindCard";
// export default function Mind(){
//                const [RestData, setRestData] = useState([])

//     useEffect(()=>{
    
//      async function fetchData() {
        
//         const proxyServer = "https://cors-anywhere.herokuapp.com/"
//         const swiggyAPI = "https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.7040592&lng=77.10249019999999&is-seo-homepage-enabled=true";
//         const response = await fetch(proxyServer+swiggyAPI);
//         const data = await response.json();
        
//           const mindSection = data?.data?.cards.find(
//           card => card?.card?.card?.header?.title === "What's on your mind?"
//         );
        
//         setRestData(mindSection?.card?.card?.imageGridCards?.info );

//     }
        
// //         setRestData(data?.data?.cards[0]?.card?.card?.imageGridCards?.info);
// //          setRestData(data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.info);
         

     
//      fetchData();
 
//     },[])
//      console.log(RestData)
//               return(<>
//             <h1 className="block text-xl my-[0.83em]  font-bold">What's on your mind?</h1>
//               <div className="flex flex-nowrap overflow-x-auto gap-2 scrollbar-hide">
//                {
                           
//                 RestData.map((MindInfo)=><MindCard key={MindInfo?.id} MindInfo={MindInfo}></MindCard>)
//                      }
//                      </div>
//                      </>
//               )
// }


import { useEffect, useState, useRef } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import MindCard from "./MindCard";

export default function Mind() {
  const [RestData, setRestData] = useState([]);
  const scrollRef = useRef(null);

  // Scroll function
  const scroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -300 : 300,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    async function fetchData() {
      try {
        const proxyServer = "https://cors-anywhere.herokuapp.com/";
        const swiggyAPI =
          "https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.7040592&lng=77.10249019999999&is-seo-homepage-enabled=true";
        const response = await fetch(proxyServer + swiggyAPI);
        const data = await response.json();

        const mindSection = data?.data?.cards.find(
          (card) => card?.card?.card?.header?.title === "What's on your mind?"
        );

        setRestData(mindSection?.card?.card?.imageGridCards?.info || []);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    }

    fetchData();
  }, []);

  return (
    <>
      {/* Heading + Arrows */}
      <div className="flex justify-between items-center mb-5">
        <h1 className="block text-xl font-bold mt-15">What's on your mind?</h1>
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
        className="flex flex-nowrap overflow-x-auto gap-2 scrollbar-hide scroll-smooth"
      >
        {RestData.map((MindInfo) => (
          <MindCard key={MindInfo?.id} MindInfo={MindInfo} />
        ))}
      </div>
    </>
  );
}
