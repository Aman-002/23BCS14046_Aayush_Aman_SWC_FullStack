import { useState } from 'react'
import './App.css'
// import ChildComp from './component/ChildComp'
// const arr = [1, 2, 3, 4, 5]

function App() {
  // Question 1: Why useState is not updating the count value immediately after setCount is called?
  // Beacuse of batch update and JS is single threaded language, so when we call setCount, it doesn't update the count value immediately, it schedules the update and when the component re-renders, it updates the count value.
  // const [count, setCount] = useState(10);
  // const [timer, setTimer] = useState(0);
  // const handleClick = ()=>{
  //   setTimer(timer => timer + 1);
  //   if(timer == 2){
  //     setCount(count => count * 2);
  //     setTimer(0);
  //   }
  // }
  const [el,setEl] = useState([""]);
  const [redoStack, setRedoStack] = useState<string[]>([]);
  const [value, setValue] = useState("");
  const handleChange = (e : text) => {
    e.preventDefault();
    setValue(e.target.value);
  }
  const handleClick = () => {
    setEl([...el, value]);
  }
  const handleUndo = () => {
    if(el.length > 0){
      const lastElement = el[el.length - 1];
      setRedoStack([...redoStack, lastElement]);
      setEl(el.slice(0, -1));
    }
  }
  const handleRedo = () => {
    if(redoStack.length > 0){
      const lastElement = redoStack[redoStack.length - 1];
      setEl([...el, lastElement]);
      setRedoStack(redoStack.slice(0, -1));
    }
  }
  return (
    <>
      {/* <p>count: {count}</p> */}
      {/* <ChildComp arr={arr} /> */}
      {
        el.map((item, index) => (
          <p key={index}>{item}</p>
        ))
      }
      <input type="text" placeholder='Enter something' onChange={(e) => handleChange(e)} />
      <button onClick={handleClick}>add</button>
      <button onClick={handleUndo}>undo</button>
      <button onClick={handleRedo}>redo</button>
    </>
  )
}

export default App
