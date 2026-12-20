
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import axios from 'axios';
import { useParams } from 'react-router';
import { useEffect } from 'react';

const schema = z.object({
  firstName: z.string().min(1, "Firstname is required").max(11, "Not more than 11 characters"),
  lastName: z.string().min(1, "Lastname is required").max(11, "Not more than 11 characters"),
  email: z.string().email("Enter a valid email"),
  password: z.string().min(4, "Password must be at least 4 characters"),
  phone: z.number()
});

const Edit = () => {
  const { id } = useParams();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const getbyid = async () => {
    try {
      const res = await axios.get(`http://localhost:8000/getuser/${id}`);

      reset(res.data.user);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getbyid();
  }, [id]);

  const onSubmit = async (d) => {
    try {
      const res = await axios.put(`http://localhost:8000/edituser/${id}`, d);
      alert(res.data.message || "User updated successfully");

    } catch (error) {
      console.log(error);
      alert(error.message || "Failed to update user");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white w-full max-w-md p-8 rounded-2xl shadow-2xl space-y-5"
      >

        <h1 className="text-3xl font-bold text-center text-purple-700">
          Edit User
        </h1>

        <p className="text-center text-gray-500">
          Update your account details
        </p>

        <div className="flex gap-3">
          <div className="w-1/2">
            <input {...register('firstName')} placeholder="First Name" className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-purple-400" />
            <p className="text-red-500 text-xs mt-1">{errors.firstName?.message}</p>
          </div>

          <div className="w-1/2">
            <input {...register('lastName')} placeholder="Last Name" className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-purple-400" />
            <p className="text-red-500 text-xs mt-1">{errors.lastName?.message}</p>
          </div>
        </div>

        <div>
          <input {...register('email')} type="email" placeholder="Email Address" className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-purple-400" />
          <p className="text-red-500 text-xs mt-1">{errors.email?.message}</p>
        </div>

        <div>
          <input {...register('phone')} type="tel" placeholder="Phone Number" className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-purple-400" />
          <p className="text-red-500 text-xs mt-1">{errors.phone?.message}</p>
        </div>

        <div>
          <input {...register('password')} type="password" placeholder="Password" className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-purple-400" />
          <p className="text-red-500 text-xs mt-1">{errors.password?.message}</p>
        </div>

        <button type="submit" className="w-full bg-purple-600 text-white p-3 rounded-lg font-semibold hover:bg-purple-800 shadow-lg hover:shadow-purple-300 transition duration-300">
          Update
        </button>

      </form>
    </div>
  );
};

export default Edit;
