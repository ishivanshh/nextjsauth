"use client";

import Link from "next/link";
import React from "react";
import { useRouter } from "next/navigation";
import toast, { Toaster } from 'react-hot-toast';
import axios from "axios";

const notify = () => toast.success("Signup successfully ✅");

export default function SignupPage() {

  // creating router
  const router = useRouter();

  const [user, setUser] = React.useState({
    username: "",
    email: "",
    password: ""
  });

  // button is disabbled if any of the above field is empty
  const buttonDisabled =
    user.email.length === 0 ||
    user.password.length === 0 ||
    user.username.length === 0;
    
  const [loading, setLoading] = React.useState(false);

  const onSignup = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      setLoading(true);
      const response = await axios.post("/api/users/signup", user);
      console.log("Signup Success", response.data);

      if (response.data?.success) {
        toast.success("Signup successful");
        router.push("/login");
      } else {
        console.log("Signup failed", response.data);
        toast.error(response.data?.error || "Signup failed");
      }
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.error || "Signup failed");
      } else {
        toast.error("Signup failed");
      }
    } finally {
      setLoading(false);
    }
  }


  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white">
      <h1 className="text-4xl font-bold mb-4">{loading ? "Signing up..." : "Signup"}</h1>
      <form onSubmit={onSignup} className="bg-white p-6 rounded-4xl shadow-md w-full max-w-sm">
        <div className="mb-4">
          <label htmlFor="username" className="block text-gray-700 font-bold mb-2">
            Username
          </label>
          <input
            type="text"
            id="username"
            name="username"
            className="w-full px-3 py-2 border rounded text-black"
            required
            placeholder="Enter your username"
            value={user.username}
            onChange={(e) => setUser({ ...user, username: e.target.value })}
          />
        </div>
        <div className="mb-4">
          <label htmlFor="email" className="block text-gray-700 font-bold mb-2">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            className="w-full px-3 py-2 border rounded text-black"
            required
            placeholder="Enter your email"
            value={user.email}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
          />
        </div>
        <div className="mb-4">
          <label htmlFor="password" className="block text-gray-700 font-bold mb-2">
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Enter your password"
            value={user.password}
            onChange={(e) => setUser({ ...user, password: e.target.value })}
            className="w-full px-3 py-2 border rounded text-black"
            required
          />
        </div>
        <button
          onClick={notify}
          type="submit"
          disabled={buttonDisabled || loading}
          className="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Signing up..." : buttonDisabled ? "Fill all fields" : "Sign Up"}
        </button>
      </form>
      <p className="mt-4">
        Already have an account?{" "}
        <Link href="/login" className="text-blue-500 hover:underline">
          Log in
        </Link>
      </p>
    </div>
  )
}
