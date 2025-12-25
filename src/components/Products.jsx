import React, { use } from "react";
import Product from "./Product";
// import Product from "./Product";

const Products = ({ productsPromised ,handleMarker,HandleAmmount}) => {
  const products = use(productsPromised);
//   console.log(products);
  return (
    <div>
      <h3>products</h3>
      <div className="grid grid-cols-2 gap-y-4">
        
        {
      products.map(product => <Product key={product.id}HandleAmmount={HandleAmmount} handleMarker={handleMarker} product={product}></Product>)
        }
      </div>
    </div>
  );
};

export default Products;
