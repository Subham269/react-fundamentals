import {useState} from 'react'

function Todo()
{
    const [todos,setTodos]=useState([])
    const [inputValue,setInputValue]=useState('')
    function deleteTodo(index)
    {
        setTodos(todos.filter((_,i)=>i!==index))
    }
    return (
        <div>
            <input type="text" value={inputValue} placeholder="Enter Your Task Here!"
            onChange={event=>{
                setInputValue(event.target.value);
            }}
            />
            <button onClick={()=>{setTodos([...todos,inputValue])
                setInputValue('')}}>Add</button>
            {todos.map((todo,index) => 
            <div key={index}>
            <p>{todo}</p>
            <button onClick={()=> deleteTodo(index)}>Delete</button>
            </div>
            ) }
        </div>
    )
} 

export default Todo

