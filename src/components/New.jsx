import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import axios from "axios"

const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5MB
const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
]

const schema = z.object({
  firstName: z
    .string()
    .min(1, "Firstname is required")
    .max(11, "Not more than 11 characters"),
  lastName: z
    .string()
    .min(1, "Lastname is required")
    .max(11, "Not more than 11 characters"),
  email: z.string().email("Enter a valid email"),
  password: z.string().min(4, "Password must be at least 4 characters"),
  phone: z.string().min(10, "Enter valid number").max(10, "Enter valid number"),
  image: z.preprocess(
    (val) => (val instanceof FileList ? val[0] : val),
    z
      .file("Image is required")
      .max(MAX_FILE_SIZE, "Max image size is 5MB")
      .mime(
        ACCEPTED_IMAGE_TYPES,
        "Only .jpg, .jpeg, .png and .webp formats are supported",
      ),
  ),
})

const New = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (d) => {
    try {
      const formappend = new FormData()

      formappend.append("image", d.image)
      formappend.append("firstName", d.firstName)
      formappend.append("lastName", d.lastName)
      formappend.append("email", d.email)
      formappend.append("phone", d.phone)
      formappend.append("password", d.password)

      const res = await axios.post("http://localhost:8000/user", formappend)
      alert(res.data.message || "user created sucessfully")
    } catch (error) {
      console.log(error)
      alert(error.message || "failed to regitser suer ")
    }
  }

  return (
    <div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white w-full max-w-md p-8 rounded-2xl shadow-2xl space-y-5"
      >
        <h1 className="text-3xl font-bold text-center text-purple-700">
          Registration Form
        </h1>

        <p className="text-center text-gray-500">Create your account</p>

        <div className="flex gap-3">
          <div className="w-1/2">
            <input
              {...register("firstName")}
              placeholder="First Name"
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-purple-400"
            />
            <p className="text-red-500 text-xs mt-1">
              {errors.firstName?.message}
            </p>
          </div>

          <div className="w-1/2">
            <input
              {...register("lastName")}
              placeholder="Last Name"
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-purple-400"
            />
            <p className="text-red-500 text-xs mt-1">
              {errors.lastName?.message}
            </p>
          </div>
        </div>

        <div>
          <input
            {...register("email")}
            type="email"
            placeholder="Email Address"
            className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-purple-400"
          />
          <p className="text-red-500 text-xs mt-1">{errors.email?.message}</p>
        </div>

        <div>
          <input
            {...register("phone")}
            type="tel"
            placeholder="Phone Number"
            className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-purple-400"
          />
          <p className="text-red-500 text-xs mt-1">{errors.phone?.message}</p>
        </div>

        <div>
          <input
            {...register("password")}
            type="password"
            placeholder="Password"
            className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-purple-400"
          />
          <p className="text-red-500 text-xs mt-1">
            {errors.password?.message}
          </p>
        </div>
        <div>
          <input
            {...register("image")}
            type="file"
            placeholder="image first"
            className=""
          />
          <p className="text-red-500 text-xs mt-1">{errors.image?.message}</p>
        </div>

        <button
          type="submit"
          className="w-full bg-purple-600 text-white p-3 rounded-lg font-semibold hover:bg-purple-800 shadow-lg hover:shadow-purple-300 transition duration-300"
        >
          Register
        </button>

        <p className="text-center text-sm text-gray-500">
          Already have an account?{" "}
          <span className="text-purple-600 font-semibold cursor-pointer">
            Login
          </span>
        </p>
      </form>
    </div>
  )
}

export default New
