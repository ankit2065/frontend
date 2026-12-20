
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router'

const Getuser = () => {
  const [data, setData] = useState([])

  const fetchuser = async () => {
    try {
      const res = await axios.get("http://localhost:8000/getusers")
  setData(res.data.user )
    } catch (error) {
      console.log(error)
    }
  }

  const deleteuser=async(id)=>{
    try {
      const res=axios.delete(`http://localhost:8000/deleteuser/${id} `)
      alert(res.data.message || "User deleted successfully");
      fetchdata();
      
    } catch (error) {
      console.log(error);
      
      
    }
  }
 const edituser = async(id)=>{
  try {
    const res= axios.put(`http://localhost:8000/edituser/${id}`)
    
  } catch (error) {
    
  }
 }
  useEffect(() => {
    fetchuser()
  }, [])

  return (
    <div className='text-red-500'>
      <table>
        <thead>
          <tr>
            <th>SN</th>
            <th>Firstname</th>
            
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {
          
          
          
          data.map((value, index) => {
            return (
              <tr key={value._id}>
                <td>{index + 1}</td>
                <td>{value?.firstName}</td>
               
                <td>
                 <Link to={`/edituser/${value._id}`}> <button className="bg-blue-500 p-2">Edit</button> </Link>
                  <button onClick={() => deleteuser(value._id)} className="bg-red-200 p-2">Delete</button>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default Getuser
