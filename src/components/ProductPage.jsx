import React from 'react'
import { useParams } from "react-router-dom";


const ProductPage = (props) => {
  const { data } = props;
  const { id } = useParams();
  console.log(id);
  const product = data.find(ele => ele.id === Number(id));
  if(!product) <p>Element not found</p>
  return (
    <div>
      <h1>Item {id}</h1>
      <p>{product.name}</p>
      <p>{product.price}</p>
    </div>
  )
}

export default ProductPage
