// src/pages/StudentPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';

function StudentPage  () {
  return (
    <div className="bg-gray-50 min-h-screen flex flex-col pt-24 pb-8">
      <div className="container mx-auto p-6">
        <div className="flex flex-col md:flex-row items-center justify-between mb-12 bg-white rounded-xl shadow-lg p-6 md:p-10">
          <div className="md:w-1/2 md:pr-8 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-extrabold text-blue-800 mb-4">
              Student Resources
            </h1>
            <p className="text-lg text-gray-600">
              Equip yourself with the knowledge and tools to succeed academically and beyond.
            </p>
          </div>
          <div className="md:w-1/2 mt-6 md:mt-0">
            <img src="https://placehold.co/600x400/1e40af/ffffff?text=Student+Resources" alt="Student Resources" className="rounded-lg shadow-md w-full" />
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
            <h2 className="text-2xl font-bold mb-2 text-blue-800">Academic Guidance</h2>
            <p className="text-gray-700">Access study guides, test prep materials, and tutoring services.</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
            <h2 className="text-2xl font-bold mb-2 text-blue-800">Skill Building</h2>
            <p className="text-gray-700">Develop foundational skills in coding, communication, and problem-solving.</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
            <h2 className="text-2xl font-bold mb-2 text-blue-800">Career Counseling</h2>
            <p className="text-gray-700">Find your passion with personalized career roadmaps and advice.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
    

export default StudentPage;