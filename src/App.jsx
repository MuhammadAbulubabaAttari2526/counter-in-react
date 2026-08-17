import { useState } from "react";
import "./App.css"
function App(){

const [count,  setCount] = useState(1)

const increament = () => count < 5 ? setCount(count + 1): setCount(count)
const decreament = () => count > 1 ? setCount(count - 1): setCount(count)

    return(
   <div className="container">
    <div  className="counter-card">
    <h1>Counter</h1>
    <div className="counter">
    <button disabled={count === 1} onClick={decreament} >-</button>
    {count}
    <button disabled={count === 5} onClick={increament}>+</button>
    </div>
        {count === 5 && (
          <p className="message">
            You cannot order more than 5 units.
          </p>
        )}
    </div>
    </div>
    )
}

export default App;