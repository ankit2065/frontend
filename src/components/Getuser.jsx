
import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router";

const Getuser = () => {
  const [data, setData] = useState([]);

  const fetchuser = async () => {
    try {
      const res = await axios.get("http://localhost:8000/getusers");
      setData(res.data.user);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteuser = async (id) => {
    try {
      await axios.delete(`http://localhost:8000/deleteuser/${id}`);
      alert("User deleted successfully");
      fetchuser();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchuser();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-5">
      <h1 className="text-3xl font-bold text-center mb-6">Users Profile</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {data.map((value) => (
          <div key={value._id} className="bg-white p-5 rounded-xl shadow text-center">
            <img src="/hero.png" alt="Profile" className="w-24 h-24 rounded-full object-cover mx-auto border-2 border-blue-500" />

            <h2 className="text-xl font-bold mt-3">{value.firstName} {value.lastName}</h2>
            <p className="text-gray-500 mt-2">{value.email}</p>
            <p className="text-gray-500">{value.phone}</p>

            <div className="flex justify-center gap-3 mt-5">
              <Link to={`/edituser/${value._id}`}>
                <button className="bg-blue-500 text-white px-4 py-2 rounded">Edit</button>
              </Link>
              <button onClick={() => deleteuser(value._id)} className="bg-red-500 text-white px-4 py-2 rounded">Delete</button>
            </div>
          </div>
        ))}
      </div>

      {data.length === 0 && <p className="text-center mt-8 text-gray-500">No users found</p>}
    </div>
  );
};

export default Getuser;
