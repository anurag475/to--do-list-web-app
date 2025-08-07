import React, { useState } from 'react'
import Create from './components/Create'
import Read from './components/Read'

const App = () => {
  const [todos, setTodos] = useState([
    { id: 1, title: "kaam krle bhai", isCompleted: false }
  ])

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
    console.log("Deleted todo with id:", id);
  }

  return (
    <div className="text-white flex w-screen h-screen bg-slate-800 p-10">
      
      <Create todos={todos} setTodos={setTodos} />
      <Read todos={todos} deleteTodo={deleteTodo} />
    </div>
  )
}

export default App
