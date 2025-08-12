import React from 'react'
import { useNavigate } from 'react-router-dom'
import type { Task } from '../types/Task';  
import { useState } from 'react'

const Create :React.FC = () => {
    const [name,setName]=useState('');
    const [description,setDescription]=useState('');
    const navigate = useNavigate();
    const [timeToStart, setTimeToStart] = useState<string>('');

    const handleCreate = () => {
        const saved = (localStorage.getItem('tasks'));
        const tasks: Task[] = saved ? JSON.parse(saved) : [];
        const newTask: Task = {
            id:Date.now(),
            name, description,
            status: "Not Done",
            TimeToStart: timeToStart || new Date().toISOString(),
    }
    tasks.push(newTask);
    localStorage.setItem('tasks',JSON.stringify(tasks))
    console.log('Task created:', newTask);
    
    navigate('/');
};
    document.title = "Create Task";
  return (
    <div>
        <h1 onClick={()=> navigate("/")} style={{cursor:"pointer", textAlign:'center', color:'white'}}>Home</h1>
        <h4 className='header' style={{marginTop:25}}>Create Task</h4>
        <br />
        <div style={{textAlign:'center', marginTop:35}}>
          <input value={name} onChange={e=>setName(e.target.value)} placeholder='Task name' />
          <br />
           <textarea value={description} onChange={e=>setDescription(e.target.value)} placeholder='Task Description' style={{marginTop:25}}></textarea>
                <br />
            <div style={{marginTop:15, textAlign:'center'}}>
              <input type="datetime-local"
            value={timeToStart}
            onChange={e => setTimeToStart(e.target.value)}/>
            </div>
            
            <br />
          <button onClick={handleCreate} style={{fontSize:'20px', marginTop:25, background:'linear-gradient',color:'black'}}>Save</button>
          </div>
  
        
    </div>
  )
}

export default Create;