import React from 'react'
import { useState, useEffect } from 'react'
import type { Task } from '../types/Task'
import { useParams, useNavigate } from 'react-router-dom'

const Details:React.FC = () => {

  const {id} = useParams<{id:string}>();
  const [task, setTask] = useState<Task | null>(null);
  const navigate = useNavigate();
  const [name,setName] = useState('');
  const [description,setDescription] = useState('');
  const [timeToStart, setTimeToStart] = useState<string>('');
  
  document.title = "Task Details";

  useEffect(()=> {
  const saved = JSON.parse(localStorage.getItem('tasks')|| '[]') as Task[];
  console.log('Saved tasks:', saved);
  console.log('Current id:', id);
  const found = saved.find(t => String(t.id) === String(id));
  console.log('Found task:', found);
  if (found){
    setTask(found);
    setName(found.name);
    setDescription(found.description);
    setTimeToStart(found.TimeToStart);
  }
},[id]);

const handleUpdate = () => {
  if (!task) return;
  const saved = JSON.parse(localStorage.getItem('tasks')|| '[]') as Task[];
  const updatedT = saved.map(t =>
    String(t.id) === String(id) ? {
      ...t, name, description, TimeToStart: timeToStart || new Date().toISOString()
    }:t
  );
  localStorage.setItem('tasks',JSON.stringify(updatedT));
  navigate('/');
}

const handleDelete = () => {
  if (!window.confirm("Delete this task?")) return;
  const saved = JSON.parse(localStorage.getItem('tasks')||'[]')as Task[];
  const updatedT = saved.filter(t => String(t.id) !== String(id));
  localStorage.setItem('tasks',JSON.stringify(updatedT))
  navigate('/');
}
    if (!task) return <div>Task not found...</div>;

  return (
    <div style={{textAlign:'center'}}>
      <h1 onClick={()=> navigate("/")} style={{cursor:'pointer', textAlign:'center'}}>Home</h1>
    <div style={{textAlign:'center', marginTop:25}}>
      <h2>Task Details</h2>
    </div>
      <p style={{marginTop:15}}>Time to start: <input type="date" value={timeToStart} onChange={e=> setTimeToStart(e.target.value)} /></p>
      <p style={{marginTop:10}}>Status: {task.status}</p>
      <div style={{marginTop:10}}>
        <input value={name} onChange={e=>setName(e.target.value)} style={{textAlign:'center'}}/>
        </div>
      <br />
      <textarea value={description} onChange={e=>setDescription(e.target.value)}></textarea>
      <br />
      <button onClick={handleUpdate} style={{justifyContent:'center', textAlign:'center', marginTop:10, fontSize:'15px', marginRight:5, backgroundColor:'green',color:'white'}}>Update</button>
      <button onClick={handleDelete} style={{justifyContent:'center', textAlign:'center', marginTop:10, fontSize:'15px', backgroundColor:'red', color:'white' }}>Delete</button>
    </div>
  )
}

export default Details