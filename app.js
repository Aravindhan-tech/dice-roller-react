function App() {
  const [number, setNumber] = React.useState(1);

  function rollDice() {
    const random = Math.floor(Math.random() * 6) + 1;
    setNumber(random);
  }

  return React.createElement(
    "div",
    { className: "container" },
    React.createElement("h1", null, "🎲 Dice Roller"),
    React.createElement("h2", null, number),
    React.createElement(
      "button",
      { onClick: rollDice },
      "Roll Dice"
    )
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(React.createElement(App));