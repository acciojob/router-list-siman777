import React from 'react'
import { useParams } from "react-router-dom";


const ProductPage = (props) => {
  const { data } = props;
  const { id } = useParams();
  console.log(id);
  const product = data.find(ele => ele.id === Number(id));
  return (
    <div>
      <p>{product.name}</p>
      <p>{product.price}</p>
    </div>
  )
}

export default ProductPage
