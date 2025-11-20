import QuantityCounter from "./QuantityCounter" ;

export default function ProductCard({
  id,
  productName,
   brand,
  image,
  price ,
  quantityCounter,
  handleProductIncrease ,
  handleProductDecrease,
  handleAddToCart ,
   startEditingProduct,
  handleDeleteProduct,

}){
  return (

<div className="ProductCard">
    <img src={image} alt="" />
    <h3>{productName}</h3>
    <p>{brand}</p>

{/* Counter for adjusting product quantity before adding to cart  */}
  <div className="counter-container">
    <QuantityCounter
    value={quantityCounter.quantity}
      onIncrease={()=> handleProductIncrease(id)}
      onDecrease={()=> handleProductDecrease(id)}
      min={0}/>
</div>

    <p>{price}</p>

    <div className="CartListBtns">
         {/* button adding  item in the cart */}
      <button onClick={() => handleAddToCart(id)}>Add to Cart</button>
        {/* edit and delete button to edit and del. items*/}
      <button onClick={()=> startEditingProduct(id)}>Edit</button>
    <button className="RemoveButton"  onClick={() => handleDeleteProduct(id)}>Delete</button>

        
  </div></div>
);









}