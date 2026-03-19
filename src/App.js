import { useState } from "react";

export default function App() {
  return (
    <main style={{ padding: '2rem', alignItems: 'center' }}>
      <AddUp />
    </main>
  )
}

function AddUp() {

  const [click, setClicker] = useState(0);
  const [isOpen, setIsOpen] = useState(true);

  function adder() {
    setClicker((curClick) => curClick + 1)
  }

  return (
    <>
      <button style={{ marginLeft: "10rem" }} onClick={() => setIsOpen((close) => !close)}>&times;</button>

      {isOpen &&
        (<div>
          <span style={{ paddingRight: "1rem" }}>{click}</span>
          <button onClick={adder} >click me!</button>
          <span>{(click === 20) ? <Message /> : ""}</span >
        </div>
        )
      }
    </>
  )
}

function Message() {
  return (
    <p>You reached 20 count!</p>
  )
}