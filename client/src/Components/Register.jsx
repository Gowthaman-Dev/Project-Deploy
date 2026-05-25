import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Register = () => {

    const navigate = useNavigate()
    
    const [form,setForm] = useState({
        name:"",email:"",number:"",password:""
    })

    const handlechnage = (e)=>{
        const {name,value} = e.target
        setForm({
            ...form,[name]:value
        })
    }

    const handlesubmit = async(e)=>{
        e.preventDefault()
        try {
            const fetchdata = await axios.post("http://localhost:5000/api/jobprotal/register",form)
            alert(fetchdata.data.msg)
            navigate("/")
        } catch (error) {
            alert(error.response.data.msg)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 overflow-hidden relative">
            
            {/* Background Decorative Element with Subtle Animation */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
                <div className="absolute -top-40 -left-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
                <div className="absolute top-0 -right-40 w-80 h-80 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
                <div className="absolute -bottom-40 left-20 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
            </div>

            {/* Card Container with Hover Effects */}
            <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 ease-in-out border border-gray-100">
                
                {/* Header Section */}
                <div className="bg-indigo-600 px-8 py-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white opacity-10 rounded-full animate-pulse"></div>
                    <h2 className="text-3xl font-extrabold text-white text-center tracking-tight">Create Account</h2>
                    <p className="mt-2 text-center text-indigo-100 text-sm">Join our community today</p>
                </div>

                {/* Form Section */}
                <div className="px-8 py-8 space-y-6">
                    <form onSubmit={handlesubmit} className="space-y-5">
                        
                        {/* Name Input */}
                        <div className="group">
                            <label className="block text-sm font-medium text-gray-700 mb-1 group-hover:text-indigo-600 transition-colors duration-300">Full Name</label>
                            <input 
                                type="text" 
                                name='name' 
                                value={form.name} 
                                placeholder='Enter the Name' 
                                onChange={handlechnage} 
                                className="appearance-none relative block w-full px-4 py-3 border border-gray-300 rounded-lg placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm transition-all duration-300 ease-in-out group-hover:border-indigo-300 shadow-sm"
                                required 
                            />
                        </div>

                        {/* Email Input */}
                        <div className="group">
                            <label className="block text-sm font-medium text-gray-700 mb-1 group-hover:text-indigo-600 transition-colors duration-300">Email Address</label>
                            <input 
                                type="email" 
                                name='email' 
                                value={form.email} 
                                placeholder='Enter the Email' 
                                onChange={handlechnage} 
                                className="appearance-none relative block w-full px-4 py-3 border border-gray-300 rounded-lg placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm transition-all duration-300 ease-in-out group-hover:border-indigo-300 shadow-sm"
                                required 
                            />
                        </div>

                        {/* Number Input */}
                        <div className="group">
                            <label className="block text-sm font-medium text-gray-700 mb-1 group-hover:text-indigo-600 transition-colors duration-300">Phone Number</label>
                            <input 
                                type="text" 
                                name='number' 
                                value={form.number} 
                                placeholder='Enter the Number' 
                                onChange={handlechnage} 
                                className="appearance-none relative block w-full px-4 py-3 border border-gray-300 rounded-lg placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm transition-all duration-300 ease-in-out group-hover:border-indigo-300 shadow-sm"
                                required 
                            />
                        </div>

                        {/* Password Input */}
                        <div className="group">
                            <label className="block text-sm font-medium text-gray-700 mb-1 group-hover:text-indigo-600 transition-colors duration-300">Password</label>
                            <input 
                                type="password" 
                                name='password' 
                                value={form.password} 
                                placeholder='Enter the Password' 
                                onChange={handlechnage} 
                                className="appearance-none relative block w-full px-4 py-3 border border-gray-300 rounded-lg placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm transition-all duration-300 ease-in-out group-hover:border-indigo-300 shadow-sm"
                                required 
                            />
                        </div>

                        {/* Submit Button with Scale & Shadow Animation */}
                        <div className="pt-2">
                            <input 
                                type="submit" 
                                value="Register" 
                                className="appearance-none w-full flex justify-center py-3 px-4 border border-transparent text-sm font-semibold rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 cursor-pointer transform transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg active:scale-95" 
                            />
                        </div>
                    </form>

                    {/* Login Link (Visual Polish) */}
                    <div className="text-center mt-4">
                        <p className="text-sm text-gray-600">
                            Already have an account? {' '}
                            <button 
                                onClick={() => navigate('/')}
                                className="font-medium text-indigo-600 hover:text-indigo-500 transition-colors duration-200 hover:underline"
                            >
                                Sign in
                            </button>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Register