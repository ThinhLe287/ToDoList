import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import type { Task } from "../types/Task";
import ToDoList from "../components/ToDoList";
import "../App.css"; 

const Home: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [sortType, setSortType] = useState<"date" | "status">("date");
  const navigate = useNavigate();


  document.title = "To Do List";
  // Load tasks từ localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks") || "[]") as Task[];
    setTasks(saved);
  }, []);

  const delTask = (id: number) => {
    if (!window.confirm("Bạn có muốn xóa task này?")) return;
    const updatedTasks = tasks.filter((task) => task.id !== id);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
    setTasks(updatedTasks);
  };

  const togTask = (id: number) => {
    const updatedT = tasks.map((task) =>
      task.id === id
        ? { ...task, status: task.status === "Done" ? "Not Done" as "Not Done" : "Done" as "Done" }
        : task
    );
    localStorage.setItem("tasks", JSON.stringify(updatedT));
    setTasks(updatedT);
  };

  // Sort
  const sortedTasks = [...tasks].sort((a, b) => {
    if (sortType === "date") {
      const ta = a.TimeToStart ? new Date(a.TimeToStart).getTime() : 0;
      const tb = b.TimeToStart ? new Date(b.TimeToStart).getTime() : 0;
      return ta - tb;
    }

    // sort theo status: Not Done lên trước, Done xuống sau, rồi theo tên
    if (a.status !== b.status) {
      return a.status === "Not Done" ? -1 : 1;
    }
    return a.name.localeCompare(b.name);
  });

  return (
    <div>
      <h1 className="header" style={{ textAlign: "center", cursor: "pointer" }} onClick={() => navigate("/")}>
        To Do List
      </h1>

      <div style={{ textAlign: "center", marginBottom: 12, marginTop: 20 }}>
        <button onClick={() => navigate("/create")} className="btn" style={{ marginRight: 12 }}>
          Create
        </button>

        <label style={{ marginRight: 8, color: "#ddd" ,marginTop:23}}>Sort by:</label>
        <select
          value={sortType}
          onChange={(e) => setSortType(e.target.value as "date" | "status")}
          style={{
            padding: "6px 10px",
            borderRadius: 6,
            background: "#111",
            color: "#fff",
            border: "1px solid #ff1a1a",
          }}
        >
          <option value="date">Date</option>
          <option value="status">Status</option>
        </select>
      </div>
      {tasks.length === 0 && <p style={{ textAlign: "center", color: "#888" }}>No tasks available</p>}
      <div style={{display:'flex', justifyContent:'center', textAlign:'center', marginTop:25}}> 
        <ToDoList tasks={sortedTasks} onDelete={delTask} onToggle={togTask}/>  
</div>
      
    </div>
  );
};

export default Home;
