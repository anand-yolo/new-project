import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// import Navbar from './components/navbar/Navbar';
import Login from "./components/Login/Login";
import Home from './screen/home/Home';

const RouterComponent = () => {
  return (
    <Router>
      {/* <Navbar /> */}

      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </Router>
  );
};

export default RouterComponent;