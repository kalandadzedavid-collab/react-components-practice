import React, { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";

const App = () => {
  let name = "Tornike";
  // let count = 0
  let siteTitle = "This is new logo";
  let isFooter = true;

  let [count, setCount] = useState(0);

  let [fName, setFname] = useState("");

  function handleIncrease() {
    setCount((prev) => prev + 1);
  }

  function handleDecrease() {
    setCount((prev) => prev - 1);
  }

  return (
    <div>
      <Header logo={siteTitle}></Header>
      <h2 style={h2Style}>{name} hi</h2>
      <h3>{count}</h3>
      <button onClick={handleIncrease}>+</button>
      <button onClick={handleDecrease}>-</button>
      <div>
        <button onClick={() => setFname("Giorgi")}>
          press button to see hidden text
        </button>
        <h4>{fName}</h4>
      </div>
      {isFooter ? (
        <Footer logo={siteTitle}></Footer>
      ) : (
        <h2>No footer content</h2>
      )}
    </div>
  );
};

export default App;

const h2Style = {
  color: "red",
};
