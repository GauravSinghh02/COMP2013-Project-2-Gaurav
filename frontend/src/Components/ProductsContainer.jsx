import ProductCard from "./ProductCard";

export default function ProductsContainer({
  data,
  productCounters,
  handleProductIncrease,
  handleProductDecrease,
  handleAddToCart,
  
  startEditingProduct,
  handleDeleteProduct,
}) {
  return (
    <div className="ProductsContainer">
      {/* Looping through every product and createing a ProductCard for it */}
      {data.map((product) => (
        <ProductCard
          key={product._id}
          {...product}
          id={product._id} // using mongodb _id

          // find the counter for this product Or default to 0 
          quantityCounter={productCounters.find((p) => p.id === product._id) ?? { id: product._id, quantity: 0 }}

          handleProductIncrease={handleProductIncrease}
          handleProductDecrease={handleProductDecrease}
          handleAddToCart={handleAddToCart}
          
          startEditingProduct={startEditingProduct}   
          handleDeleteProduct={handleDeleteProduct}  

         
        />
      ))}
    </div>
  );
}