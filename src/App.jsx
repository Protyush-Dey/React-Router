import { useState } from "react";
import "./App.css";
import {Link, Route, Routes } from "react-router";
import Home from "./Home";
import About from "./About";
import Login from "./Login";
import Navbar from "./Navbar";
import Collage from "./Collage";
import Subject from "./Subject";
import Student from "./Student";
function App() {
  return (
    <>


      <Routes>
        <Route element={<Navbar/>}>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/login" element={<Login/>} />
        </Route>
        
        <Route path="/collage" element={<Collage/>}>
        <Route index element={<Subject/>} />
       <Route path="student" element={<Student/>} />
        </Route>
      </Routes>
    </>
  );
}
export default App;
