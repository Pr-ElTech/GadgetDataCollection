import React from "react";
import "../CSS/ErrorM.css";
import { HiMiniXMark } from "react-icons/hi2";

const ErrorMessage = () => {
  return (
    <div className="ErrorBox">
      <h1>Kindly Input a Gadget</h1>
      <HiMiniXMark className="Error" />
    </div>
  );
};

export default ErrorMessage;
