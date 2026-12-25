
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import axios from 'axios';
import { useParams } from 'react-router';
import { useEffect, useState } from 'react';

const schema = z.object({
  firstName: z.string().min(1, "Firstname is required").max(11, "Not more than 11 characters"),
  lastName: z.string().min(1, "Lastname is required").max(11, "Not more than 11 characters"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(1, "Phone number is required"),
  password: z.string().optional(),
  image: z.any().optional(),
});

const Edit = () => {
  const { id } = useParams();
  const [profileImage, setProfileImage] = useState('');
  const [preview, setPreview] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      password: '',
    },
  });

  const getbyid = async () => {
    try {
      const res = await axios.get(`http://localhost:8000/getuser/${id}`);

      reset({
        ...res.data.user,
        password: '',
        phone: String(res.data.user.phone || ''),
      });

      setProfileImage(res.data.user.image || '');
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getbyid();
  }, [id]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();

      formData.append('firstName', data.firstName);
      formData.append('lastName', data.lastName);
      formData.append('email', data.email);
      formData.append('phone', data.phone);

      if (data.password) {
        formData.append('password', data.password);
      }

      if (data.image && data.image[0]) {
        formData.append('image', data.image[0]);
      }

      const res = await axios.put(
        `http://localhost:8000/edituser/${id}`,
        formData
      );

      alert(res.data.message || 'Profile updated successfully');

      getbyid();
      setPreview('');
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || 'Failed to update profile');
    }
  };

  const imageUrl = preview
    ? preview
    : profileImage
      ? `http://localhost:8000/uploads/${profileImage}`
      : '';

  const imageField = register('image');

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-12">

      <div className="mx-auto max-w-2xl">

        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            Edit Profile
          </h1>
          <p className="mt-2 text-gray-500">
            Manage your personal information and profile settings.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10"
        >

          {/* Profile Image */}

          <div className="mb-8 flex flex-col items-center border-b border-gray-100 pb-8">

            <div className="relative">

              <div className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-4 border-purple-100 bg-gray-100">

                {imageUrl ? (
                  <img
                    src={imageUrl}
                    alt="Profile"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="text-4xl font-bold text-purple-500">
                    A
                  </span>
                )}

              </div>

              <label
                htmlFor="profileImage"
                className="absolute bottom-1 right-1 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-purple-600 text-white shadow-md transition hover:bg-purple-700"
              >
                <span className="text-xl">+</span>
              </label>

            </div>

            <h2 className="mt-4 text-lg font-semibold text-gray-800">
              Profile Picture
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Upload a new photo for your account.
            </p>

            <input
              id="profileImage"
              type="file"
              accept="image/*"
              className="hidden"
              {...imageField}
              onChange={(e) => {
                imageField.onChange(e);
                handleImageChange(e);
              }}
            />

          </div>

          {/* Personal Information */}

          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-800">
              Personal Information
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Update your basic account details.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                First Name
              </label>
              <input
                {...register('firstName')}
                placeholder="First Name"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
              />
              <p className="mt-1 text-xs text-red-500">
                {errors.firstName?.message}
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Last Name
              </label>
              <input
                {...register('lastName')}
                placeholder="Last Name"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
              />
              <p className="mt-1 text-xs text-red-500">
                {errors.lastName?.message}
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Email Address
              </label>
              <input
                {...register('email')}
                type="email"
                placeholder="Email Address"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
              />
              <p className="mt-1 text-xs text-red-500">
                {errors.email?.message}
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Phone Number
              </label>
              <input
                {...register('phone')}
                type="tel"
                placeholder="Phone Number"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
              />
              <p className="mt-1 text-xs text-red-500">
                {errors.phone?.message}
              </p>
            </div>

          </div>

          {/* Password */}

          <div className="mb-8 mt-8 border-t border-gray-100 pt-6">

            <h2 className="text-lg font-semibold text-gray-800">
              Change Password
            </h2>

            <p className="mb-4 mt-1 text-sm text-gray-500">
              Leave this field empty if you don't want to change your password.
            </p>

            <input
              {...register('password')}
              type="password"
              placeholder="Enter new password"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
            />

          </div>

          {/* Buttons */}

          <div className="flex flex-col gap-3 sm:flex-row">

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 rounded-lg bg-purple-600 px-6 py-3 font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? 'Updating...' : 'Save Changes'}
            </button>

            <button
              type="button"
              onClick={() => {
                setPreview('');
                getbyid();
              }}
              className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              Cancel
            </button>

          </div>

        </form>

      </div>
    </div>
  );
};

export default Edit;