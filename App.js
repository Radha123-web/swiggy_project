
import React from "react";
import { useState } from "react";
import "./src/index.css";
import ReactDOM from "react-dom/client";
import Restaurant from "./src/Components/Restaurant";
import RestaurantMenu from "./src/Components/RestaurantMenu";
import SearchFood from "./src/Components/SearchFood";
import { BrowserRouter, Route, Routes } from "react-router";
import Home from "./src/Components/Home";
import CheckOut from "./src/Components/CheckOut";
import SecondaryHome from "./src/Components/SecondaryHome";
import { store } from "./src/stored/stores";
import Mind from "./src/Components/Mind";
import {Provider} from "react-redux"

function App() {
  return (
    <>
<Provider  store={store}>
<BrowserRouter>
<Routes>
  <Route path="/" element={<Home></Home>}></Route>
   <Route element={<SecondaryHome></SecondaryHome>}>
   <Route path="/restaurant" element={<Restaurant></Restaurant>}></Route> 
       
    <Route path="/city/delhi/:id" element={<RestaurantMenu></RestaurantMenu>}></Route> 
       <Route path="/city/delhi/:id/search" element={<SearchFood></SearchFood>}></Route> 

    </Route>
    <Route path="/checkout" element={<CheckOut></CheckOut>}></Route>
  <Route path="/Mind/:id" element={<Mind></Mind>}></Route> 


</Routes>
</BrowserRouter>
</Provider>    
   
     
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
