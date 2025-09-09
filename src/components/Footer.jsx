import React from 'react'
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-white">Fynally</h3>
          <p className="text-gray-400">
            Your life companion, guiding your journey from student to employee. We believe in growth and empowerment at every stage.
          </p>
        </div>
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link to="/student" className="text-gray-400 hover:text-white transition duration-300">Student</Link></li>
            <li><Link to="/learner" className="text-gray-400 hover:text-white transition duration-300">Learner</Link></li>
            <li><Link to="/intern" className="text-gray-400 hover:text-white transition duration-300">Intern</Link></li>
            <li><Link to="/employee" className="text-gray-400 hover:text-white transition duration-300">Employee</Link></li>
          </ul>
        </div>
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">Follow Us</h3>
          <ul className="space-y-2">
            <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Facebook</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Twitter</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">LinkedIn</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Instagram</a></li>
          </ul>
        </div>
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">Contact</h3>
          <p className="text-gray-400">
            Email: <a href="mailto:info@fynally.com" className="hover:text-white">info@fynally.com</a>
          </p>
          <p className="text-gray-400">
            Address: 123 Career Path, Growth City, 45678
          </p>
        </div>
      </div>
      <div className="container mx-auto px-6 mt-8 pt-8 border-t border-gray-700 text-center">
        <p>&copy; 2025 Fynally. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
