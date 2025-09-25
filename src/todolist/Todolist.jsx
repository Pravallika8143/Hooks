
import React, {useReducer} from 'react'
import { reducer,initialState } from './TodolistReducer';

function Todolist() {
    var[state]=useReducer(reducer,initialState);
  return (
    <div className='border border-3 p-2 m-3 border-primary'>
        <h1>Todolist</h1>
        <ul>
            {
                state.todos?.map((todo)=>{
                    return<li>{todo}</li>
                })
            }
        </ul>
    </div>
  )
}

export default Todolist