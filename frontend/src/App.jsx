import "./App.css";
import GroceriesAppContainer from "./Components/GroceriesAppContainer";


// Author: Gaurav
// Project-2 => Grocery App + CRUD operations (Edited My Project 1 Files)
// The project displays a single page grocery list where user can add or remove items to a shopping cart and get total amount at checkout
// Now we can Add products into the Database via Product Form. also, we can edit and delete products


export default function App(){
  return (
    <>
    {/* Rendering GroceriesAppContainer  */}
      <GroceriesAppContainer />

    </>
  );
}