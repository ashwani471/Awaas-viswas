// import React from "react";
import Signup from "./pages/Signup";
import "./App.css";
// import Navbar from "./layout/Navbar";
// import Footer from "./layout/Footer";
import Login from "./pages/Login";
import { Routes, Route } from "react-router-dom";
import MainLayout from "./layout/MainLayout";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
        </Route>
      </Routes>
    </div>
  );
};

export default App;
