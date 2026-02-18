import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
import AddProject from "./Layout/AddCategory";
import Navbar from "./Layout/Navbar";
import Dashboard from "./Pages/Category";
import Tasks from "./Pages/Post";
import ProjectTasks from "./Pages/CategoryPosts";
import AddTask from "./Layout/AddPost";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import PrivateRoute from "./PrivateRouter/privateroute";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route element={<PrivateRoute />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/project/:projectId" element={<ProjectTasks />} />
          <Route path="/addCategory" element={<AddProject />} />
          <Route path="/addCategory/:id" element={<AddProject />} />
          <Route path="/addTask" element={<AddTask />} />
          <Route path="/addTask/:id" element={<AddTask />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
