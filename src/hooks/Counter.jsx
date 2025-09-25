import React from 'react'
import { useCounter } from './counterhook';

function Counterhook() {
  var [count,inc,dec]=useCounter(0);
  return (
    <div className='border border-3 p-2 m-3 border-danger'>
      <h1>Custom Hooks</h1>
      <div className='border border-3 p-2 m-3 border-primary'>
        <h1>Counter:{count}</h1>
        <button  class="me-2" onClick={()=>{inc()}}>Increment</button>
        <button onClick={()=>{dec()}}>Decrement</button>
      </div>
    </div>
  )
}

export default Counterhook