import React from 'react'
import { useEffect } from 'react' // Preserved import as requested
import { Link, useNavigate } from 'react-router-dom'

const NavBar = () => {
    const navigate = useNavigate()

    const handleclick = (e) => {
        e.preventDefault()
        localStorage.removeItem("jwttoken")
        navigate("/")
    }

    return (
        <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    
                    {/* Logo Section */}
                    <div className="flex-shrink-0 flex items-center cursor-pointer hover:opacity-80 transition-opacity duration-200">
                        <div className="text-2xl font-extrabold text-indigo-600 tracking-tight">
                            LOGO
                        </div>
                    </div>

                    {/* Navigation Links */}
                    <div className="hidden md:flex space-x-8 items-center">
                        <Link 
                            to="/" 
                            className="text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200"
                        >
                            Login
                        </Link>
                        <Link 
                            to="/register" 
                            className="text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200"
                        >
                            Register
                        </Link>
                        <Link 
                            to="/dashboard" 
                            className="text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200"
                        >
                            DashBoard
                        </Link>
                    </div>

                    {/* Logout Button */}
                    <div className="flex items-center">
                        <button 
                            onClick={handleclick} 
                            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg text-sm font-semibold shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 active:scale-95"
                        >
                            LogOut
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default NavBar