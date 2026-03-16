import React from "react";
import "../CSS/Card.css";
import { FiMinusCircle } from "react-icons/fi";

const Card = ({ goods, deleteBtn }) => {
  return (
    <section className="cards">
      <span onClick={deleteBtn} className="remove">
        <FiMinusCircle />
      </span>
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
