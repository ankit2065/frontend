import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from "react-router";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import {
  ChevronDown,
  ChevronRight,
  HelpCircle,
  LogOut,
  MessageSquare,
  Moon,
  Settings,
  Users,
} from "lucide-react";
import { useAuth } from '../contex/Authcontex';

const Navbar = () => {
  const { logout, loading, user } = useAuth();
  const navigate = useNavigate();
  const [logoutError, setLogoutError] = useState("");
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [user?.image]);

  const handleLogout = async () => {
    setLogoutError("");
    setIsLoggingOut(true);

    const result = await logout();
    setIsLoggingOut(false);

    if (result.success) {
      alert("logout");
    } else {
      setLogoutError("Could not log out. Please try again.");
    }
  };

  const profileImageUrl =
    user?.image && !imgError
      ? `http://localhost:8000/uploads/${user.image}`
      : null;

  const fullName =
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
    user?.name ||
    user?.email ||
    "User";

  const initials = (user?.firstName?.[0] || user?.email?.[0] || "U").toUpperCase();

  return (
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
                <DropdownMenu.Root>
                  <DropdownMenu.Trigger asChild>
                    <button
                      type="button"
                      aria-label="Account menu"
                      className="relative flex h-10 w-10 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                    >
                      {profileImageUrl ? (
                        <img
                          src={profileImageUrl}
                          alt={fullName}
                          onError={() => setImgError(true)}
                          className="h-10 w-10 rounded-full object-cover border border-slate-300"
                        />
                      ) : (
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-sm font-semibold text-white">
                          {initials}
                        </span>
                      )}
                      <span
                        aria-hidden="true"
                        className="absolute -top-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-[#e41e3f] ring-2 ring-white"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#3a3b3c] text-white ring-2 ring-white"
                      >
                        <ChevronDown className="h-3 w-3" strokeWidth={2.5} />
                      </span>
                    </button>
                  </DropdownMenu.Trigger>

                  <DropdownMenu.Portal>
                    <DropdownMenu.Content
                      align="end"
                      sideOffset={8}
                      className="z-50 w-80 rounded-xl border border-[#3a3b3c] bg-gray-700 p-3 text-[#e4e6eb] shadow-2xl outline-none"
                    >
                      <div className="mb-2 rounded-lg border border-[#3e4042] bg-[#242526] p-2 shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
                        <DropdownMenu.Item
                          onSelect={() => navigate("/profile")}
                          className="flex w-full cursor-pointer items-center gap-3 rounded-lg p-2 text-left text-[#e4e6eb] outline-none hover:bg-[#3a3b3c] focus:bg-[#3a3b3c]"
                        >
                          {profileImageUrl ? (
                            <img
                              src={profileImageUrl}
                              alt={fullName}
                              onError={() => setImgError(true)}
                              className="h-9 w-9 rounded-full object-cover"
                            />
                          ) : (
                            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#3a3b3c] text-sm font-semibold text-white">
                              {initials}
                            </span>
                          )}
                          <span className="text-[15px] font-semibold text-[#e4e6eb]">
                            {fullName}
                          </span>
                        </DropdownMenu.Item>

                        <DropdownMenu.Separator className="my-2 h-px bg-[#3e4042]" />

                        <DropdownMenu.Item
                          onSelect={() => navigate("/user")}
                          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#3a3b3c] px-3 py-2 text-sm font-semibold text-[#e4e6eb] outline-none hover:bg-[#4e4f50] focus:bg-[#4e4f50]"
                        >
                          <Users className="h-4 w-4" />
                          <span>See all profiles</span>
                        </DropdownMenu.Item>
                      </div>

                      <div className="space-y-0.5">
                        <DropdownMenu.Item
                          onSelect={() => navigate("/profile")}
                          className="flex w-full cursor-pointer items-center justify-between rounded-lg px-2 py-2 text-left text-[#e4e6eb] outline-none hover:bg-[#3a3b3c] focus:bg-[#3a3b3c]"
                        >
                          <span className="flex items-center gap-3">
                            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#3a3b3c]">
                              <Settings className="h-5 w-5 text-[#e4e6eb]" />
                            </span>
                            <span className="text-[15px] font-medium">Settings &amp; privacy</span>
                          </span>
                          <ChevronRight className="h-5 w-5 text-[#b0b3b8]" />
                        </DropdownMenu.Item>

                        <DropdownMenu.Item className="flex w-full cursor-pointer items-center justify-between rounded-lg px-2 py-2 text-left text-[#e4e6eb] outline-none hover:bg-[#3a3b3c] focus:bg-[#3a3b3c]">
                          <span className="flex items-center gap-3">
                            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#3a3b3c]">
                              <HelpCircle className="h-5 w-5 text-[#e4e6eb]" />
                            </span>
                            <span className="text-[15px] font-medium">Help &amp; support</span>
                          </span>
                          <ChevronRight className="h-5 w-5 text-[#b0b3b8]" />
                        </DropdownMenu.Item>

                        <DropdownMenu.Item className="flex w-full cursor-pointer items-center justify-between rounded-lg px-2 py-2 text-left text-[#e4e6eb] outline-none hover:bg-[#3a3b3c] focus:bg-[#3a3b3c]">
                          <span className="flex items-center gap-3">
                            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#3a3b3c]">
                              <Moon className="h-5 w-5 text-[#e4e6eb]" />
                            </span>
                            <span className="text-[15px] font-medium">Display &amp; accessibility</span>
                          </span>
                          <ChevronRight className="h-5 w-5 text-[#b0b3b8]" />
                        </DropdownMenu.Item>

                        <DropdownMenu.Item className="flex w-full cursor-pointer items-center justify-between rounded-lg px-2 py-2 text-left text-[#e4e6eb] outline-none hover:bg-[#3a3b3c] focus:bg-[#3a3b3c]">
                          <span className="flex items-center gap-3">
                            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#3a3b3c]">
                              <MessageSquare className="h-5 w-5 text-[#e4e6eb]" />
                            </span>
                            <span className="flex flex-col">
                              <span className="text-[15px] font-medium leading-tight">Give feedback</span>
                              <span className="text-xs text-[#b0b3b8]">CTRL B</span>
                            </span>
                          </span>
                        </DropdownMenu.Item>

                        <DropdownMenu.Item
                          onSelect={handleLogout}
                          disabled={isLoggingOut}
                          className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-2 py-2 text-left text-[#e4e6eb] outline-none hover:bg-[#3a3b3c] focus:bg-[#3a3b3c] data-[disabled]:cursor-wait data-[disabled]:opacity-60"
                        >
                          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#3a3b3c]">
                            <LogOut className="h-5 w-5 text-[#e4e6eb]" />
                          </span>
                          <span className="text-[15px] font-medium">
                            {isLoggingOut ? "Signing out..." : "Log out"}
                          </span>
                        </DropdownMenu.Item>
                      </div>

                      <p className="mt-2 px-2 text-xs leading-relaxed text-[#b0b3b8]">
                        Privacy · Terms · Advertising · Ad Choices · Cookies · More
                      </p>
                    </DropdownMenu.Content>
                  </DropdownMenu.Portal>
                </DropdownMenu.Root>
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
  );
};
export default Navbar
