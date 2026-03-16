import React from "react";
import "../CSS/Card.css";

const Card = ({ goods }) => {
  return (
    <section className="cards">
      <button className="remove">-</button>
      <img className="imageC" src="" alt="" />
      <h1>{goods.Name}</h1>
      <h1>{goods.Price}</h1>
      <h1>{goods.Brand}</h1>
      <span>
        <button>Buy</button>
        <button>Swap</button>
      </span>
    </section>
  );
};

export default Card;
