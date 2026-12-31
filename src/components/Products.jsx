import React from 'react'
import Card from './Card'
import {NavLink} from "react-router-dom"

const Products = ({ data }) => {
    return (
        <div>
            {
                data.map((ele) => (
                    <NavLink to={`/items/${ele.id}`} key={ele.id}>
                        <Card info={ele} />
                    </NavLink>
                ))
            }

        </div>
    )
}

export default Products
