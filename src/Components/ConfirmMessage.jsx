import React from "react";
import "../CSS/ConfirmM.css";
import { ImCheckmark2 } from "react-icons/im";

const ConfirmMessage = () => {
  return (
    <div className="Confirm">
      <h1>Gadget Added Succesfully</h1>
      <ImCheckmark2 className="mark" />
    </div>
  );
};

export default ConfirmMessage;
