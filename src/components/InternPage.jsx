import React from 'react'

function InternPage() {
  return (
<div className="bg-gray-50 min-h-screen flex flex-col pt-24 pb-8">
      <div className="container mx-auto p-6">
        <div className="flex flex-col md:flex-row items-center justify-between mb-12 bg-white rounded-xl shadow-lg p-6 md:p-10">
          <div className="md:w-1/2 md:pr-8 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-extrabold text-blue-800 mb-4">
              Internship Opportunities
            </h1>
            <p className="text-lg text-gray-600">
              Gain real-world experience and build your network with top companies.
            </p>
          </div>
          <div className="md:w-1/2 mt-6 md:mt-0">
            <img src="https://placehold.co/600x400/1e40af/ffffff?text=Internship+Opportunities" alt="Internship Opportunities" className="rounded-lg shadow-md w-full" />
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
            <h2 className="text-2xl font-bold mb-2 text-blue-800">Search & Apply</h2>
            <p className="text-gray-700">Filter through our extensive list of verified internship listings.</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
            <h2 className="text-2xl font-bold mb-2 text-blue-800">Resume Building</h2>
            <p className="text-gray-700">Craft a professional resume and cover letter that stand out.</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
            <h2 className="text-2xl font-bold mb-2 text-blue-800">Interview Prep</h2>
            <p className="text-gray-700">Master the art of the interview with our mock interview sessions.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InternPage
