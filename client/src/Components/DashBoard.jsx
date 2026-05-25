import React, { useState } from 'react'
import NavBar from './NavBar'
import { useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const DashBoard = () => {
    const navigate = useNavigate()
    const [showdata,setShowData] = useState([])
    const token = localStorage.getItem("jwttoken")
    useEffect(()=>{
        if (!token) {
            navigate("/")
            return
        }

        const fetchdata =async()=>{
            try {
                const ress = await axios.get("http://localhost:5000/api/jobprotal/dashboardjob",{
                    headers:{Authorization:token}
                })
                setShowData(ress.data.getdatas)
            } catch (error) {
                
            }
        }
        fetchdata()
    },[token])

  return (
    <>
    <NavBar/>
    <div>
        {showdata.map((e)=>(
            <div key={e._id}>{e.name}{e.email}{e.number}</div>
        ))}
    </div>
    </>
  )
}

export default DashBoard
