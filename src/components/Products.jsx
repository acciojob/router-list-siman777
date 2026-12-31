import React from 'react'
import Card from './Card'
import { NavLink } from "react-router-dom"

const Products = ({ data }) => {
    return (
        <div>
            <h1>Item List</h1>
            <ul>
                {
                    data.map((ele) => (
                        <li key={ele.id}>
                            <NavLink to={`/items/${ele.id}`} >
                                <Card info={ele} />
                            </NavLink>
                        </li>
                    ))
                }
            </ul>

        </div>
    )
}

export default Products
