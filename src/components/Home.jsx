import React from 'react'
import { Link } from 'react-router-dom';

function Home() {
    return (
        <div className="bg-gray-50 min-h-screen flex flex-col pt-24 pb-8">
            <div className="container mx-auto p-6 text-center">
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-blue-800 mb-4">
                    Your Life. Your Journey.
                </h1>
                <p className="text-lg md:text-xl text-gray-600 mb-12 max-w-4xl mx-auto">
                    From student to employee, we're with you every step of the way, guiding your growth and empowering your potential.
                </p>
                <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12 mb-16">
                    <Link to="/student" className="flex flex-col items-center p-4 bg-white rounded-xl shadow-lg transform hover:scale-105 transition duration-300">
                        <img src="https://placehold.co/150x150/1e40af/ffffff?text=Student" alt="Student icon" className="rounded-full border-4 border-blue-800" />
                        <span className="mt-4 text-lg font-semibold text-gray-800">Student</span>
                    </Link>
                    
                    <Link to="/learner" className="flex flex-col items-center p-4 bg-white rounded-xl shadow-lg transform hover:scale-105 transition duration-300">
                        <img src="https://placehold.co/150x150/047857/ffffff?text=Learner" alt="Learner icon" className="rounded-full border-4 border-emerald-700" />
                        <span className="mt-4 text-lg font-semibold text-gray-800">Learner</span>
                    </Link>
                    
                    <Link to="/intern" className="flex flex-col items-center p-4 bg-white rounded-xl shadow-lg transform hover:scale-105 transition duration-300">
                        <img src="https://placehold.co/150x150/1e40af/ffffff?text=Intern" alt="Intern icon" className="rounded-full border-4 border-blue-800" />
                        <span className="mt-4 text-lg font-semibold text-gray-800">Intern</span>
                    </Link>
                    
                    <Link to="/employee" className="flex flex-col items-center p-4 bg-white rounded-xl shadow-lg transform hover:scale-105 transition duration-300">
                        <img src="https://placehold.co/150x150/047857/ffffff?text=Employee" alt="Employee icon" className="rounded-full border-4 border-emerald-700" />
                        <span className="mt-4 text-lg font-semibold text-gray-800">Employee</span>
                    </Link>
                </div>
                <Link to="/student" className="bg-emerald-700 text-white px-8 py-4 rounded-full font-semibold text-xl hover:bg-emerald-600 transition duration-300 shadow-xl">
                    Start Your Journey
                </Link>
            </div>
        </div>
    )
}

export default Home
