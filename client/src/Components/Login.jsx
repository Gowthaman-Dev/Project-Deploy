import axios from "axios"
import { useState } from "react"
import { useNavigate } from "react-router-dom"


const Login = () => {
  const navigate = useNavigate()
  const [loginform,setLoginForm] = useState({
    email:"",password:""
  })
  const handlechange =(e)=>{
    const {name,value} = e.target
    setLoginForm({
      ...loginform,[name]:value
    })
  }
  const handlesubmit = async(e)=>{
    e.preventDefault()
    try {
      const fetchdata = await axios.post('http://localhost:5000/api/jobprotal/login',loginform)
      localStorage.setItem("jwttoken",fetchdata.data.token)
      alert(fetchdata.data.msg)
      navigate("/dashboard")
    } catch (error) {
      alert(error.response.data.msg)
    }
  }
  
  return (
   <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 overflow-hidden relative">
      
      {/* Background Animated Blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute top-0 -right-40 w-80 h-80 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse animation-delay-2000"></div>
        <div className="absolute -bottom-40 left-20 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse animation-delay-4000"></div>
      </div>

    {/* Card with Hover Scale & Shadow Animation */}
    <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-2xl shadow-xl border border-gray-100 transition-all duration-500 ease-in-out hover:scale-[1.02] hover:shadow-2xl hover:shadow-indigo-500/10">
      
      <div className="text-center">
        <h2 className="mt-2 text-3xl font-extrabold text-gray-900">Sign in to your account</h2>
        <p className="mt-2 text-sm text-gray-600">
          Or <span className="font-medium text-indigo-600 hover:text-indigo-500 cursor-pointer transition-colors duration-200" onClick={() => navigate('/register')}>start your 14-day free trial</span>
        </p>
      </div>

      <form onSubmit={handlesubmit} className="mt-8 space-y-6">
        <div className="space-y-5 rounded-md shadow-sm">
          <div>
            <label htmlFor="email" className="sr-only">Email address</label>
            <input 
              id="email"
              type="email" 
              name="email" 
              onChange={handlechange} 
              placeholder="Enter the Email" 
              className="appearance-none rounded-lg relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-300 ease-in-out hover:border-indigo-300 focus:scale-[1.01]"
              required
            />
          </div>
          <div>
            <label htmlFor="password" className="sr-only">Password</label>
            <input 
              id="password"
              type="password" 
              name="password" 
              placeholder="Enter the Password" 
              onChange={handlechange} 
              className="appearance-none rounded-lg relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-300 ease-in-out hover:border-indigo-300 focus:scale-[1.01]"
              required
            />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <input
              id="remember-me"
              name="remember-me"
              type="checkbox"
              className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded cursor-pointer transition duration-200 ease-in-out hover:scale-110"
            />
            <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900 cursor-pointer hover:text-indigo-600 transition-colors duration-200">
              Remember me
            </label>
          </div>

          <div className="text-sm">
            <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500 transition-all duration-200 hover:scale-105 inline-block">
              Forgot your password?
            </a>
          </div>
        </div>

        <input 
          type="submit" 
          value="Sign in"
          className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-semibold rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 cursor-pointer transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg active:scale-95 transform"
        />
      </form>
      
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-300"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-white text-gray-500">New to our platform?</span>
        </div>
      </div>

      <button 
        onClick={()=>{navigate('/register')}}
        className="w-full flex justify-center py-3 px-4 border border-gray-300 text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-300 ease-in-out hover:scale-[1.02] hover:shadow-md active:scale-95"
      >
        Create an Account
      </button>
    </div>
   </div>
  )
}

export default Login