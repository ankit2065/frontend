import React from 'react'
import { Link,  useNavigate } from "react-router";
import { useAuth } from '../contex/Authcontex';

const Navbar = () => {
  const { logout,loading,user } = useAuth();
  const [logoutError, setLogoutError] = React.useState("");
  const [isLoggingOut, setIsLoggingOut] = React.useState(false);

  const handleLogout = async () => {
    setLogoutError("");
    setIsLoggingOut(true);

    const result = await logout();
    setIsLoggingOut(false);

    if (result.success) {
     alert("logout")
    } else {
      setLogoutError("Could not log out. Please try again.");
    }
  };

 



return(
     <>
      <header className="border-b border-slate-200 bg-white">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="text-lg font-bold tracking-[0.16em] text-slate-900">
            OWN facebook <span className="text-orange-600">.</span>
          </Link>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-slate-600">
            <Link to="/" className="transition-colors hover:text-orange-600">Home</Link>
            <Link to="/register" className="transition-colors hover:text-orange-600">Register</Link>
            <Link to="/user" className="transition-colors hover:text-orange-600">Users</Link>
            {!loading && (
              user ? (
                <div className="flex items-center gap-3">
                  <span className="text-slate-700">Hi, {user.firstName || user.name || user.email}</span>
                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={isLoggingOut}
                    className="rounded-md bg-slate-900 px-4 py-2 text-white transition-colors hover:bg-orange-600 disabled:cursor-wait disabled:opacity-60"
                  >
                    {isLoggingOut ? "Signing out..." : "Log out"}
                  </button>
                </div>
              ) : (
                <Link
                  to="/Login"
                  className="rounded-md bg-slate-900 px-4 py-2 text-white transition-colors hover:bg-orange-600"
                >
                  Sign in
                </Link>
              )
            )}
          </div>
        </nav>
      </header>
      {logoutError && (
        <p className="mx-auto max-w-6xl px-4 pt-3 text-sm text-red-700 sm:px-6 lg:px-8" role="alert">
          {logoutError}
        </p>
      )}
    </>
)
};
export default Navbar
