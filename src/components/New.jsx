
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000",
  withCredentials: true,
});

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];

const schema = z.object({
  firstName: z.string().min(1, "First name is required").max(11, "Maximum 11 characters"),
  lastName: z.string().min(1, "Last name is required").max(11, "Maximum 11 characters"),
  email: z.string().email("Enter a valid email"),
  password: z.string().min(4, "Password must be at least 4 characters"),
  phone: z.string().min(10, "Enter a valid phone number").max(10, "Enter a valid phone number"),
  image: z.preprocess(
    (val) => (val instanceof FileList ? val[0] : val),
    z
      .file("Profile image is required")
      .max(MAX_FILE_SIZE, "Image must be less than 5MB")
      .mime(ACCEPTED_IMAGE_TYPES, "Only JPG, PNG and WEBP are allowed")
  ),
});

const New = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data) => {
    try {
      // Register the user
      const formData = new FormData();

      formData.append("image", data.image);
      formData.append("firstName", data.firstName);
      formData.append("lastName", data.lastName);
      formData.append("email", data.email);
      formData.append("phone", data.phone);
      formData.append("password", data.password);

      await API.post("/user", formData);

      // Automatically log in after registration
      await API.post("/logeed", {
        email: data.email,
        password: data.password,
      });

      alert("Account created successfully!");

      // Reload so AuthProvider can fetch the logged-in user
      window.location.href = "/";
    } catch (error) {
      console.log(error.response?.data || error.message);

      alert(
        error.response?.data?.message ||
        "Registration failed. Please try again."
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-md">

        {/* Brand heading */}
        <div className="text-center mb-6">
          <h1 className="text-5xl font-bold text-blue-600 tracking-tight">
            Connect
          </h1>

          <p className="text-gray-600 mt-2 text-lg">
            Connect with friends and share your moments.
          </p>
        </div>

        {/* Registration card */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white rounded-xl shadow-lg p-6 space-y-4"
        >
          <div className="text-center border-b pb-4">
            <h2 className="text-2xl font-bold text-gray-900">
              Create a new account
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              It's quick and easy.
            </p>
          </div>

          {/* First and last name */}
          <div className="flex gap-3">
            <div className="w-1/2">
              <input
                {...register("firstName")}
                placeholder="First name"
                className="w-full border border-gray-300 bg-gray-50 rounded-lg p-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
              <p className="text-red-500 text-xs mt-1">
                {errors.firstName?.message}
              </p>
            </div>

            <div className="w-1/2">
              <input
                {...register("lastName")}
                placeholder="Last name"
                className="w-full border border-gray-300 bg-gray-50 rounded-lg p-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
              <p className="text-red-500 text-xs mt-1">
                {errors.lastName?.message}
              </p>
            </div>
          </div>

          {/* Email */}
          <div>
            <input
              {...register("email")}
              type="email"
              placeholder="Email address"
              className="w-full border border-gray-300 bg-gray-50 rounded-lg p-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
            <p className="text-red-500 text-xs mt-1">
              {errors.email?.message}
            </p>
          </div>

          {/* Phone */}
          <div>
            <input
              {...register("phone")}
              type="tel"
              placeholder="Phone number"
              className="w-full border border-gray-300 bg-gray-50 rounded-lg p-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
            <p className="text-red-500 text-xs mt-1">
              {errors.phone?.message}
            </p>
          </div>

          {/* Password */}
          <div>
            <input
              {...register("password")}
              type="password"
              placeholder="New password"
              className="w-full border border-gray-300 bg-gray-50 rounded-lg p-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
            <p className="text-red-500 text-xs mt-1">
              {errors.password?.message}
            </p>
          </div>

          {/* Profile image */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Profile picture
            </label>

            <input
              {...register("image")}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="w-full text-sm text-gray-600 border border-gray-300 rounded-lg p-3"
            />

            <p className="text-red-500 text-xs mt-1">
              {errors.image?.message}
            </p>
            <p className="text-gray-400 text-xs mt-1">
              JPG, PNG or WEBP. Maximum size: 5MB.
            </p>
          </div>

          {/* Register button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold py-3 rounded-lg transition duration-200"
          >
            {isSubmitting ? "Creating account..." : "Sign Up"}
          </button>

          <p className="text-center text-sm text-gray-500">
            By signing up, you agree to our Terms and Privacy Policy.
          </p>

        </form>
      </div>
    </div>
  );
};

export default New;
