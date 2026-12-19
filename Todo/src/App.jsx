 import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
 import { addTodo,deleteTodo } from '../TodoSlice'
 function App() {
  const [input,setInput] = useState("")
   const dispatch = useDispatch()
   const todos = useSelector((state)=>state.todos)
   console.log(todos)
   return (
     <div>
        <h1>Todo App</h1>
        <input type="text" 
           value={input}
           placeholder='enter todo'
           onChange={(e)=>setInput(input)}
        />
        <button onClick={()=>{dispatch(addTodo(input)); setInput("")}}>Add</button>

        {todos.map((todo,index)=>(
           <div key={index}>
            <h2>{todo}</h2>
            <button onClick={()=>dispatch(deleteTodo(index))}>delete</button>

           </div>
        ))}
     </div>
   )
 }
 
 export default App
 