import { useState } from "react"
function App()
{
  let [ counter, setCounter] = useState(0)
  function addCounter(){
    console.log('value of the pointer is ', counter);
    setCounter(counter+1)
    
  }
  function removeCounter()
  {
    console.log('value of the counter is ', counter);
    setCounter(counter-1)
    
  }
  return (
    <>
    <h1>this is a simppe counter program to learn react hooks</h1>
    <h2>Value of counter is {counter}</h2>
    <button onClick={addCounter}> add</button>
    <br />
    <button onClick={removeCounter} >remove</button>
    </>

  )


}

export default App