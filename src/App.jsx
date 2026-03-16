import { useState } from "react";
import Header from "./Components/Header";
import Card from "./Components/Card";
import "./App.css";
import Body from "./Components/Body";

function App() {
  return (
    <>
      <Header />
      <section>
        {/* <Card /> */}
        <Body />
      </section>
    </>
  );
}

export default App;
