import React from "react";

const Card = (props) => {
    const { name, category, price, image }=props.info;
    return (
        <div className="menu-card" data-test-id={`menu-item-${category}`}>

            <img src={image} alt={name} className="menu-image" />

            <div className="menu-details">
                <h3>{name}</h3>
                <p>{category}</p>
                <p>₹{price}</p>
            </div>

        </div>
    );
};

export default Card;