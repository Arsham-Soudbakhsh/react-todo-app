import React from 'react'

export default function Todo(props) {


    const remover =(id)=>{
        props.onRemove(id);
        
    }

    const editor=(id)=>{
        props.onCheck(id)
    }
    



    return (
        
        <div className={`todo ${props.completed ? "completed": "" }`} style={{ display: 'flex' }}>
            <li className="todo-item">{props.title}</li>

            <button className="check-btn" onClick={()=> editor(props.id)}>
                <i className="fas fa-check" aria-hidden="true"></i>
            </button>

            <button className="trash-btn" onClick={()=>remover(props.id)}>
                <i className="fas fa-trash" aria-hidden="true" ></i>
            </button>
        </div>
    )
}

