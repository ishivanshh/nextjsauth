"use client";

import Link from "next/link";
import React from "react";
import { useRouter } from "next/navigation";
// import {axios} from "axios";



export default function SignupPage() {
  const [user , setUser] = React.useState({
    username: "",
    email: "",
    password: ""
  });

  const router = useRouter();

  const onSignup = async () => {

  }


  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white">
      <h1 className="text-4xl font-bold mb-4">Sign Up</h1>
      <form className="bg-white p-6 rounded-4xl shadow-md w-full max-w-sm">
        <div className="mb-4">
          <label htmlFor="username" className="block text-gray-700 font-bold mb-2">
            Username
          </label>
          <input
            type="text"
            id="username"
            name="username"
            className="w-full px-3 py-2 border rounded"
            required
            placeholder="Enter your username"
            value={user.username}
            onChange= {(e) => setUser({...user , username: e.target.value})}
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
            className="w-full px-3 py-2 border rounded"
            required
            placeholder="Enter your email"
            value={user.email}
            onChange= {(e) => setUser({...user , email: e.target.value})}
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
            onChange= {(e) => setUser({...user , password: e.target.value})}
            className="w-full px-3 py-2 border rounded"
            required
          />
        </div>
        <button
          type="submit"
          onClick = {onSignup}
          className="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition duration-200"
        >
          Sign Up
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