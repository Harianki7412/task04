// src/components/Navbar.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Navbar () {
  const [isNavOpen, setIsNavOpen] = useState(false);

  return (
   <nav className="bg-white shadow-lg fixed w-full z-50 rounded-b-lg">
      <div className="container mx-auto px-6 py-4 md:flex md:justify-between md:items-center">
        <div className="flex items-center justify-between w-full md:w-auto">
          <Link to="/" className="text-2xl font-bold text-blue-800 hover:text-blue-600 transition duration-300">
            Fynally
          </Link>
          <div className="md:hidden">
            <button
              onClick={() => setIsNavOpen(!isNavOpen)}
              className="text-gray-500 hover:text-gray-600 focus:outline-none focus:text-gray-600"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current">
                <path fillRule="evenodd" clipRule="evenodd" d="M4 5h16a1 1 0 010 2H4a1 1 0 110-2zm0 6h16a1 1 0 010 2H4a1 1 0 010-2zm0 6h16a1 1 0 010 2H4a1 1 0 010-2z"/>
              </svg>
            </button>
          </div>
        </div>
        <div className={`md:flex items-center transition-all duration-300 ${isNavOpen ? 'block' : 'hidden'} w-full md:w-auto`}>
          <div className="flex flex-col md:flex-row md:mx-6 md:my-0 my-4 space-y-2 md:space-y-0 md:space-x-8 text-lg font-semibold">
            <Link to="/" className="text-gray-700 hover:text-blue-800 transition duration-300 rounded-lg p-2 md:p-0">Home</Link>

            <Link to="/student" className="text-gray-700 hover:text-blue-800 transition duration-300 rounded-lg p-2 md:p-0">Student</Link>
            
            <Link to="/learner" className="text-gray-700 hover:text-blue-800 transition duration-300 rounded-lg p-2 md:p-0">Learner</Link>
            
            <Link to="/intern" className="text-gray-700 hover:text-blue-800 transition duration-300 rounded-lg p-2 md:p-0">Intern</Link>
            
            <Link to="/employee" className="text-gray-700 hover:text-blue-800 transition duration-300 rounded-lg p-2 md:p-0">Employee</Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;