import React from 'react'
import Counter from './counter/Counter'
import Todolist from './Todolist/Todolist'
import Counterhook from './hooks/counter'


function App() {
  return (
    <div className='border border-3 p-2 m-2 border-dark'>
        <h1>useReducer</h1>
        <Counter></Counter>
        <Todolist></Todolist>
        <Counterhook></Counterhook>
    </div>
  )
}

export default App