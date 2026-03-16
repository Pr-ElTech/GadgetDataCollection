import React from "react";
import "../CSS/Header.css";
import { TbSettingsStar } from "react-icons/tb";

const Header = () => {
  return (
    <header>
      <h1>
        <span>PR-EL</span> FIX <TbSettingsStar className="rings" />
      </h1>
    </header>
  );
};

export default Header;
