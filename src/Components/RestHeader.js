
// import { useSelector } from "react-redux"
// import { Link } from "react-router"

// export default function RestHeader(){
// const counter=useSelector( state=> state.cartslice.count)
//           return(
//               <div className="conatiner w-[80%] mx-auto py-4 px-8 flex justify-between bg-amber-400 font-serif ">
//                         <div className="flex justify-between container mx-auto py-8   ">
//             <img className="w-40 h-12 ml-8" src="https://res.cloudinary.com/dutdah0l9/image/upload/v1720058694/Swiggy_logo_bml6he.png"></img>
           
//               <div className=" text-black text-base font-bold flex gap-15 items-center mr-8">
//                     <a target="_blank" href="https://www.swiggy.com/corporate/">Swiggy Corporate</a>
//                     <a target="_blank" href="https://www.swiggy.com/search">Search</a>
//                     <a target="_blank" href="https://www.swiggy.com/offers-near-me">Offers</a>
//                     <a target="_blank" href="https://www.swiggy.com/corporate/">Sign in</a>
//                      <div>
//               <Link to ="/checkout">
//               <p >Cart {`(${counter})`}</p>
//               </Link>
//               </div>
//                 </div>
            
//               </div>
//               </div>
//           )    
// }

import { useSelector } from "react-redux";
import { Link } from "react-router";
import { FiSearch } from "react-icons/fi";
import { FiPercent } from "react-icons/fi";
import { FiHelpCircle } from "react-icons/fi";
import { FiUser } from "react-icons/fi";
import { FiShoppingBag } from "react-icons/fi";



export default function RestHeader() {
  const counter = useSelector((state) => state.cartslice.count);

  return (
    <header className="w-full shadow-md">
      <div className="container mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo & Location */}
        <div className="flex items-center  ml-29 gap-4">
          <img
            className="w-40 h-12  font-serif rounded-2xl " 
            src="https://www.swiggy.com/corporate/wp-content/uploads/2024/10/swiggy-logo.webp"
            alt="logo"
          />
          <div className="flex items-center gap-">
            {/* <span className="font-bold">Other</span> */}
           
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex items-center gap-8 text-sm font-medium">
          <a
            href="https://www.swiggy.com/corporate/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 hover:text-orange-500"
          >
            <FiShoppingBag  className="text-xl"/> Swiggy Corporate
          </a>
          <a
            href="https://www.swiggy.com/search"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 hover:text-orange-500"
          >
            <FiSearch className="text-xl"/> Search
          </a>
          <a
            href="https://www.swiggy.com/offers-near-me"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 hover:text-orange-500"
          >
            <FiPercent  className="text-xl"/> Offers{" "}
            <span className="text-xs text-orange-500 font-bold">NEW</span>
          </a>
          <a
            href="https://www.swiggy.com/support"
            className="flex items-center gap-2 hover:text-orange-500"
          >
            <FiHelpCircle className="text-xl" /> Help
          </a>
          <a
            href="#"
            className="flex items-center gap-2 hover:text-orange-500"
          >
            <FiUser className="text-xl"/> Sign In
          </a>

          {/* Cart */}
          <Link
            to="/checkout"
            className="flex items-center gap-2 hover:text-orange-500"
          >
            <FiShoppingBag  className="text-xl"/> Cart <span>({counter})</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
