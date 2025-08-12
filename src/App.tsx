import './App.css';
import React from "react";
import Create from "./pages/Create";
import Home from "./pages/Home";
import Details from "./pages/Details";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const App:React.FC =() => {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<Create />} />
        <Route path="/detail/:id" element={<Details/>} />
      </Routes>
    </Router>
  );
}
export default App;