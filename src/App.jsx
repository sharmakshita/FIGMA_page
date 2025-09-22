import React from "react";
import Navbar from "./Components/Navbar";
import Sidepanel from "./Components/Sidebar";
import Homepage from "./Components/Homepage";
import Footer from "./Components/Footer";
import "./App.css";

const App = () => {
  return (
    <div className="app">
      <Navbar />
      <div className="main-layout">
        <Homepage />
        
      </div>
    </div>
  );
};

export default App;
