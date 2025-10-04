import React from "react";
import './card.css';

const Card = (props) => {
    return (
        <>
            <div className="card">
                <h1>{props.titel}</h1>
                <p>{props.disc}</p>
            </div>
        </>
    )
}

export default Card;