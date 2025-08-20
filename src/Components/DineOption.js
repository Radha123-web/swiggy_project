import { useRef, useState, useEffect } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import dineoutRestaurants from "../utlis/DineData";
import DineCard from "./DineCard";

export default function DineOption() {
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
    <div className="w-[80%] mx-auto mt-20 mb-20">
      {/* Heading + Arrows */}
      <div className="flex justify-between items-center mb-5">
        <p className="text-3xl font-bold">
          Discover best restaurants on Dineout
        </p>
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
        className="flex flex-nowrap overflow-x-auto gap-5 scrollbar-hide scroll-smooth"
      >
        {dineoutRestaurants.map((RestData) => (
          <DineCard key={RestData?.info?.id} RestData={RestData} />
        ))}
      </div>
    </div>
  );
}
