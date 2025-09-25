import React, { useReducer } from 'react'
import { initialState, reducer } from './CounterReducer';

function Counter() {
    var[state,dispatch]=useReducer(reducer,initialState);
    console.log(state);
 return (
    <div className='border border-3 p-2 m-3 border-primary'>
        <h1>Counter:{state.count}</h1>
        <button class="me-2" onClick={()=>{dispatch({type:"INC"})}}>Increment</button>
        <button onClick={()=>{dispatch({type:"DEC"})}}>Decrement</button>
    </div>
  )
}

export default Counter