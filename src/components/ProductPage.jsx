import React from 'react'
import { useParams } from "react-router-dom";


const ProductPage = (props) => {
  const { data } = props.data;
  const { id } = useParams();
  const product = data.find(ele => ele.id === id);
  return (
    <div>
      <p>{product.name}</p>
      <p>{product.price}</p>
    </div>
  )
}

export default ProductPage
