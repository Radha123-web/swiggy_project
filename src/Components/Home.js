import FoodOption from "./FoodOption"
import Header from './Header'
import GroceryOption from './GroceryOption'
import DineOption from './DineOption'


export default function Home(){
   return(
              <>
                    <Header />
                    <FoodOption/>
                    <GroceryOption/>
                    <DineOption/>
                  
              </>
   )           
}