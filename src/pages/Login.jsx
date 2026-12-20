import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { z } from "zod";
import { useAuth } from "../contex/Authcontex";



const loginSchema = z.object({
  email: z.string().trim().min(1, "Email is required").email("Enter a valid email address"),
  password: z.string().min(2, "Password must be at least 6 characters")
});

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" }
  });

  const onSubmit = async ({ email, password }) => {
    setError("");
    const result = await login(email, password);
    if (result.success) {
      navigate("/");
    } else {
      setError(result.message);
    }
  };
  useAuth

  return (
    <main className="min-h-screen bg-[#f7f8f6] text-[#183b37]">
      <div className="grid min-h-screen lg:grid-cols-[minmax(350px,0.9fr)_1.1fr]">
        <aside className="relative hidden overflow-hidden bg-[#153d38] px-12 py-10 text-white lg:flex lg:min-h-screen lg:flex-col xl:px-16">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "repeating-linear-gradient(135deg, transparent 0, transparent 55px, rgba(255,255,255,.11) 56px, transparent 57px)"
            }}
          />
          <div className="relative flex h-full flex-col">
            <Link to="/" className="w-fit text-sm font-bold tracking-[0.18em]">
              DATABASE<span className="text-[#f18b68]">.</span>
            </Link>

            <div className="my-auto max-w-lg py-16">
              <p className="mb-6 text-xs font-semibold tracking-[0.2em] text-[#f3a286]">
                MEMBER ACCESS
              </p>
              <h2 className="font-serif text-5xl leading-[1.08] xl:text-6xl">
                Good to have
                <br />
                you back.
              </h2>
              <div className="mt-10 flex items-center gap-4">
                <span className="h-px w-12 bg-[#f18b68]" />
                <span className="text-sm text-white/70">Your space is ready.</span>
              </div>
            </div>

            <p className="text-[11px] font-medium tracking-[0.16em] text-white/50">
              PRIVATE ACCOUNT SIGN IN
            </p>
          </div>
        </aside>

        <section className="flex min-h-screen flex-col px-6 py-7 sm:px-10 lg:px-14 xl:px-24">
          <header className="lg:hidden">
            <Link to="/" className="text-sm font-bold tracking-[0.18em]">
              DATABASE<span className="text-[#e76f4c]">.</span>
            </Link>
          </header>

          <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">
            <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-[#b45239]">
              ACCOUNT SIGN IN
            </p>
            <h1 className="font-serif text-4xl leading-tight sm:text-5xl">Welcome back</h1>
            <p className="mt-3 text-sm text-[#60716d]">
              Sign in with the email linked to your account.
            </p>

            <form className="mt-10 space-y-6" onSubmit={handleSubmit(onSubmit)}>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-semibold">
                  Email address
                </label>
                <input
                  autoComplete="email"
                  autoFocus
                  className="w-full border border-[#cbd4d0] bg-white px-4 py-3.5 text-[#183b37] outline-none transition focus:border-[#153d38] focus:ring-2 focus:ring-[#153d38]/15"
                  id="email"
                  name="email"
                  placeholder="you@example.com"
                  required
                  type="email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  {...register("email")}
                />
                {errors.email && (
                  <p className="mt-2 text-sm text-[#a7372d]" id="email-error">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between gap-4">
                  <label htmlFor="password" className="text-sm font-semibold">
                    Password
                  </label>
                  <button
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="text-xs font-semibold text-[#60716d] underline decoration-[#a9b5b0] underline-offset-4 hover:text-[#153d38] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#153d38]"
                    onClick={() => setShowPassword((visible) => !visible)}
                    type="button"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
                <input
                  autoComplete="current-password"
                  className="w-full border border-[#cbd4d0] bg-white px-4 py-3.5 text-[#183b37] outline-none transition focus:border-[#153d38] focus:ring-2 focus:ring-[#153d38]/15"
                  id="password"
                  name="password"
                  placeholder="Enter your password"
                  required
                  type={showPassword ? "text" : "password"}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={errors.password ? "password-error" : undefined}
                  {...register("password")}
                />
                {errors.password && (
                  <p className="mt-2 text-sm text-[#a7372d]" id="password-error">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {error && (
                <p
                  className="border-l-2 border-[#b83d32] bg-[#fff0ed] px-3 py-2.5 text-sm text-[#8d2d26]"
                  role="alert"
                >
                  {error}
                </p>
              )}

              <button
                className="w-full bg-[#d85f40] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#bd4d33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#153d38] disabled:cursor-wait disabled:opacity-60"
                disabled={isSubmitting}
                type="submit"
              >
                {isSubmitting ? "Signing in..." : "Sign in"}
              </button>
            </form>

            <p className="mt-8 text-sm text-[#60716d]">
              New here?{" "}
              <Link
                className="font-bold text-[#153d38] underline decoration-[#e2a38e] underline-offset-4 hover:text-[#b45239]"
                to="/register"
              >
                Create an account
              </Link>
            </p>
          </div>

          <footer className="mx-auto w-full max-w-md border-t border-[#dce2df] pt-4 text-xs text-[#7d8b87]">
            Secure access to your account
          </footer>
        </section>
      </div>
    </main>
  );
};

export default Login;