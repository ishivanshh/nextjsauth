"use client";

import Link from "next/link";
import React from "react";
import { useRouter } from "next/navigation";
// import {axios} from "axios";
import { useState } from "react";


export default function LoginPage() {
  const [user , setUser] = React.useState({
    // setuser is responsible for updating the state of the user object when the input fields change
    email: "",
    password: ""
  });

  const router = useRouter();

  const onLogin = async () => {

  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white">
      <h1 className="text-4xl font-bold mb-4">login page</h1>
      <form className="bg-white p-6 rounded-4xl shadow-md w-full max-w-sm">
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
            className="w-full px-3 py-2 border rounded"
            required
          />
        </div>
        <button
          type="submit"
          onClick = {onLogin}
          className="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition duration-200"
        >
          Log In
        </button>
      </form>
      <p className="mt-4">
        Dont have an account?{" "}
        <Link href="/signup" className="text-blue-500 hover:underline">
          Sign Up
        </Link>
      </p>
    </div>
  )
}