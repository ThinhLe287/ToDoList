import React from 'react'
import { useNavigate } from 'react-router-dom'
import type { Task } from '../types/Task';

type ToDoListProps = {
    tasks : Task[];
    onDelete: (id:number)=>void;
    onToggle:(id:number)=>void;
}

const ToDoList: React.FC<ToDoListProps>= ({tasks, onDelete, onToggle})=>{
    const navigate = useNavigate();
 document.title = "To-Do List";
    return(
        <ul>
            {tasks.map((task)=>(
                <li key={task.id} style={{margin:"8px 0"}}>
                    <span style={{
                        textDecoration: task.status === "Done" ? "line-through" : "none",
                    marginTop:50}} >
                        {task.name} | {new Date(task.TimeToStart).toLocaleDateString()} | {task.status}
                    </span>
                    <button style={{marginLeft:25, marginRight:5, color:'black', backgroundColor:'lightblue'}} onClick={()=> navigate(`/detail/${task.id}`)}>Details</button>
                    <button style={{marginRight:5, backgroundColor:'#ffe066', color:'#333'}} onClick={()=>onToggle(task.id)}>Check</button>
                    <button style={{backgroundColor:'#ff4d4d', color:'white'}} onClick={()=>onDelete(task.id)}>Delete</button>
                </li>
            ))}
        </ul>
    );
};

export default ToDoList