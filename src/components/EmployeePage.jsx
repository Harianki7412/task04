import React from 'react'

function EmployeePage() {
  return (
    <div className="bg-gray-50 min-h-screen flex flex-col pt-24 pb-8">
      <div className="container mx-auto p-6">
        <div className="flex flex-col md:flex-row-reverse items-center justify-between mb-12 bg-white rounded-xl shadow-lg p-6 md:p-10">
          <div className="md:w-1/2 md:pl-8 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-extrabold text-blue-800 mb-4">
              Career Advancement
            </h1>
            <p className="text-lg text-gray-600">
              Take your career to the next level with continuous professional development and networking.
            </p>
          </div>
          <div className="md:w-1/2 mt-6 md:mt-0">
            <img src="https://placehold.co/600x400/047857/ffffff?text=Career+Advancement" alt="Career Advancement" className="rounded-lg shadow-md w-full" />
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
            <h2 className="text-2xl font-bold mb-2 text-blue-800">Leadership Training</h2>
            <p className="text-gray-700">Programs designed to help you transition into leadership roles.</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
            <h2 className="text-2xl font-bold mb-2 text-blue-800">Mentorship Network</h2>
            <p className="text-gray-700">Connect with senior professionals for guidance and career advice.</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
            <h2 className="text-2xl font-bold mb-2 text-blue-800">Job Listings</h2>
            <p className="text-gray-700">Explore new employment opportunities curated for experienced professionals.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EmployeePage
