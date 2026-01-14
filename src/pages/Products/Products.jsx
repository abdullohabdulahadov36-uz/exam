import { useState } from "react";
import CreateProduct from "../CreateProduct/CreateProduct";





function Products() {

  const [products, setProducts] = useState([])

  const addProduct = (product) => {
     setProducts([...products, product])
  }


  return <div className="mb-40">

    <hr style={{width: "1125px", marginBottom: "12px"}}/>

    <h2 className="ml-50 font-bold text-2xl">Mahsulotlar ro'yxati</h2>

    {products.map((product) => (
        <div key={product.id}>
          <h4>{product.title}</h4>
          <p>{product.price} so‘m</p>
          {product.image && (
            <img src={product.image} alt="" width="100" />
          )}
        </div>
    ))}
  



  </div>;

}

export default Products;
