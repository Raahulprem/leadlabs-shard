import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom"; // Import BrowserRouter

import Landing from "./pages/Landing";
import Home from "./pages/Home";
import Settings from "./pages/Settings";
import CreateList from "./pages/Create";
import Login from "./pages/Login";
import List from "./pages/List";

const CustomRoutes = () => {
  return (
    <Router>
      {" "}
      {/* Wrap your Routes with a BrowserRouter */}
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/list/:id" element={<List />} />
        <Route path="/create" element={<CreateList />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Landing />} />
      </Routes>
    </Router>
  );
};

export default CustomRoutes;
