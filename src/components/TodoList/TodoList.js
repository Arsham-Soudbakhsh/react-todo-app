import React, { useState } from 'react'
import Header from './Header'
import Todo from './Todo'
////////////////////////////////////////////////////////////////////
export default function TodoList() {
    
    const [todos,setTodos]= useState([])
    const [todoTitle,setTodoTitle] = useState("")
    const [status,setStatus] = useState("all")
    
    /////////////////////////////////////////////////////////////////////
    
    
    const addTodo = (event)=>{
        event.preventDefault();
        let newTodo = {
            id: todos.length+1,
            title : todoTitle,
            completed : false
        }
        setTodos ([...todos,newTodo])
        setTodoTitle("")
        event.target[0].value =""
        
    }
    
    const todoTitles =(event)=>{
        setTodoTitle(event.target.value)
        
        
    }

    const statusHandler = (event)=>{
        setStatus(event.target.value)
    }

    const removeTodo=(id)=>{
        
        let delToDo = [...todos]
        //console.log(delToDo);
        let mainIndexToDo = delToDo.findIndex(index =>{return index.id === id})
        //console.log(mainIndexToDo);
        delToDo.splice(mainIndexToDo,1)
        setTodos(delToDo)
    }

    const editTodo=(id)=>{
        let eToDo = [...todos]
        
        eToDo[id-1].completed = ! eToDo[id-1].completed
        
        setTodos(eToDo)
        
        
    }
    
    ////////////////////////////////////////////////////////////////////
  return (
    <>
        <Header />
            <form onSubmit={addTodo}>
                <input type="text" className="todo-input" maxLength="40" onChange={todoTitles}/>
                <button className="todo-button" type="submit"  >
                    <i className="fas fa-plus-square"></i>
                </button>
                <div className="select">
                    <select name="todos" className="filter-todo" onChange={statusHandler}>
                        <option value="all">All</option>
                        <option value="completed">Completed</option>
                        <option value="uncompleted">Uncompleted</option>
                    </select>
                </div>
            </form>

        <div className="todo-container">
            <ul className="todo-list">
                {
                status === "completed" && todos.filter(gajet=> gajet.completed).map(to=>(
                    <Todo key={to.id} {...to} onRemove={removeTodo} onCheck={editTodo}/>
                    ))
                }
                {
                    status === "uncompleted" && todos.filter(gajet=> !gajet.completed).map(to=>(
                        <Todo key={to.id} {...to} onRemove={removeTodo} onCheck={editTodo}/>
                    ))
                }
                {
                    status === "all" && todos.map(to=>(
                        <Todo key={to.id} {...to} onRemove={removeTodo} onCheck={editTodo}/>
                    ))
                }   
                    
                    
            </ul>
        </div>
    </>
  )
}

