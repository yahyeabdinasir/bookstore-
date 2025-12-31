import React from "react";
import Navbar from "./components/navbar";
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/homePage";
import AddBooks from "./pages/addBooks";
function App() {
  return (
    <div className="font-mono bg-blue-100 min-h-screen ">
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/add-books" element={<AddBooks />} />
      </Routes>
    </div>
  );
}

export default App;
