import { useState, useEffect } from "react" ;
import axios from "axios";

import NavBar from "./NavBar";
import ProductsContainer from "./ProductsContainer";
import CartContainer from "./CartContainer" ;
import ProductForm from "./ProductForm" ;


export default function  GroceriesAppContainer(){
  

  const [products,  setProducts] = useState([]); // state to store all products coming from MongoDB
  const [formData, setFormData] =  useState({ // form state to add/edit product
    productName: "",
     brand: "",
    image: "",
     price: "",
    _id: "",
});

const [postResponse, setPostResponse] = useState(""); // To stote the message after Adding/editng/deleting the product
const [isEditing,  setIsEditing] =  useState(false); // To check if user  is Editing a new product

const [cart, setCart] = useState([]);  // To keeps the track/store of what/which items are added in the cart by the user
const [productCounters, setProductCounters]=useState([]);

 const priceToNumber=(priceStr)=>Number(priceStr.replace("$", "")); // converting price string to number for calc.
 
  
  useEffect(()=>{
  handleProductsDB();
  },[postResponse]); // refetch products whenever we add/edit/delete products as postResponse changes everytime

  // get ALl products
const handleProductsDB = async() =>{
   try{

    const response =await axios.get("http://localhost:3000/products") ;
    setProducts(response.data);

      // resetting the counters
    setProductCounters(
      response.data.map((p)=>({
        id: p._id,
        quantity: 0,
    
      })));
   }catch (error) {
   console.log(error.message) ;

  }};


// handles input field changes in product form
  const handleOnChange =(e) =>{
   setFormData((prev)=> {
  return { ...prev, [e.target.name]: e.target.value } ;
});
};
 

  // form reset
  const handleResetForm=() =>  {
  setFormData({
    productName: "",
    brand: "",
     image: "",
    price: "",
      _id: "",

  });
  };

  
  // on product submit/Add/update
  const handleOnSubmit = async(e)=>{

  e.preventDefault();

  try{  
    if (isEditing){ // checking if user is adding new producting or editing existing one
        // Update producrt
      handleOnUpdate(formData._id);
       handleResetForm();
      setIsEditing(false);
}
  else{ // Add new product 
      await axios.post("http://localhost:3000/products",formData)
      .then((response)=> setPostResponse(response.data.message))
       .then(()=>handleResetForm()) ; // calling reset form func. after adding product
}} catch(error){
     console.log(error.message);
}};

  
  // Delete product by id
  const handleOnDelete= async(id) =>{
    try {
      const response = await axios.delete(`http://localhost:3000/products/${id}`);
      setPostResponse(response.data.message);
    }catch (error) {
      console.log(error.message);
    }
  };

      // fetching the product data into the form for editing
  const handleOnEdit = async (id) => {
    try {
      const productToEdit = await axios.get(`http://localhost:3000/products/${id}`);
        console.log(productToEdit);
      setFormData({
        productName: productToEdit.data.productName,
        brand: productToEdit.data.brand,
        image: productToEdit.data.image,
        price: productToEdit.data.price,
        _id: productToEdit.data._id,
      });

      setIsEditing(true); // setting editing flag to true
    } catch (error) {
      console.log(error.message);
    }
  };

  
  // update product to database
  const handleOnUpdate = async (id) => {
    try {
      const result = await axios.patch(
        `http://localhost:3000/products/${id}`,
        formData
      );
      setPostResponse(result.data.message);
    } catch (error) {
      console.log(error.message);
    }
  };






  ///////////////////////////////
  

  // decreases quantity for product card but not below 0
  const handleProductDecrease = (id)=> {
    setProductCounters((prev) =>
     prev.map((p) =>
     p.id === id && p.quantity > 0 ? { ...p, quantity: p.quantity - 1 }: p ) );
 };

 // increases quantity for product by 1 whenever user clicks + button
   const handleProductIncrease = (id) =>{
    setProductCounters((prev) =>
      prev.map((p) => p.id === id ? { ...p, quantity: p.quantity + 1 } : p  ));
  };

  // when user clicks Add to Cart for aa product
  const handleAddToCart = (id) => {
    const productInfo = products.find((p) => p._id === id); // using mongo _id instead of local json file
    const counter = productCounters.find((c) => c.id === id)?.quantity ?? 0;

    if (counter <= 0) {
      alert("Please select quantity greater than 0"); // adding alert if user clicks addd to cart without selecting any quantuty
      return;
    }

     // updating cart if product already exists, if it doesnot exist already then, adding as new product to cart
    setCart((prev) => {
      const exists = prev.find((item) => item.productId === id);
      if (exists) {
        return prev.map((item) =>
          item.productId === id
            ? { ...item, quantity: item.quantity + counter }
            : item
        );
      } else {
        return [
          ...prev,
          {
            productId: id,
            productName: productInfo.productName,
            brand: productInfo.brand,
            image: productInfo.image,
            priceNumber: priceToNumber(productInfo.price),
            quantity: counter,
          },
        ];
      }
    });

    // resetting the product quantity back to 0
    setProductCounters((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, quantity: 0 } : p
      )
    );
  };

  // To remove an item/product FROM the Cart
  const handleRemoveFromCart = (id) =>
    setCart((prev) => prev.filter((item) => item.productId !== id));

  // increase quantity for the product INSIDE the Cart
  const handleCartIncrease = (id) =>
    setCart((prev) =>
      prev.map((item) =>
        item.productId === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );

    // decrease quantity inside cart but keeping minimum >1
  const handleCartDecrease = (id) =>
    setCart((prev) =>
      prev.map((item) =>
        item.productId === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
// clearinig/emptying the cart
  const handleEmptyCart = () => setCart([]);


  // calculating the total price of all the items in the cart 
  const cartTotal = cart.reduce(
    (sum, item) => sum + item.priceNumber * item.quantity,
    0
  );




//render
  return (
    
  <div id="root">

      {/* nav bar */}
<NavBar cartCount={cart.length} />
      
<div className="GroceriesApp-Container">

    <div className="LeftColumn">
         <ProductForm
        formData={formData}
        handleOnChange={handleOnChange}
        handleOnSubmit={handleOnSubmit}
        isEditing={isEditing}/>

    {/* Shows message on add/edit/delete */}
  <p style={{ color: "green", marginTop: "7px" }}> {postResponse} </p> </div>
      
      {/* all products list */}
   <ProductsContainer
     data={products}
      productCounters={productCounters}
      handleProductIncrease={handleProductIncrease}
      handleProductDecrease={handleProductDecrease}
      handleAddToCart={handleAddToCart}

      startEditingProduct={handleOnEdit}
      handleDeleteProduct={handleOnDelete} />

      {/* shopping cart */}
        <CartContainer
          cart={cart}
          handleRemoveFromCart={handleRemoveFromCart}
          handleCartIncrease={handleCartIncrease}
          handleCartDecrease={handleCartDecrease}
          handleEmptyCart={handleEmptyCart}
          cartTotal={cartTotal}/>
  
</div></div>
);










 
  

















}