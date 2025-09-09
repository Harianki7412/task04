// src/App.jsx
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './components/Home';
import StudentPage from './components/StudentPage';
import LearnerPage from './components/LearnerPage';
import InternPage from './components/InternPage';
import EmployeePage from './components/EmployeePage';
import Footer from './components/Footer';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/student" element={<StudentPage />} />
        <Route path="/learner" element={<LearnerPage />} />
        <Route path="/intern" element={<InternPage />} />
        <Route path="/employee" element={<EmployeePage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;