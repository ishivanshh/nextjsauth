"use client";

import axios from "axios";
import Link from "next/link";
import { toast, Toaster } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ProfilePage() {
  const router = useRouter();
  const [data, setData] = useState("nothing");

  const logout = async () => {
    try {
      await axios.get("/api/users/logout");
      toast.success("logout successfully");
      router.push("/login");
    } catch (error: any) {
      console.log(error.message);
      toast.error("Logout failed. Please try again.");
    }
  }
  const getuserdetials = async () => {
    const response = await axios.get("/api/users/me");
    console.log(response.data);

    setData(response.data.data.username);
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white">
      <h1 className="text-4xl font-bold mb-4">Profile Page</h1>
      <p className="text-lg">Welcome to your profile!</p>
      <h2 className="mt-2 text-red-500 p-2  bg-green-500">{data === "nothing" ? "Nothing" : <Link href={`/profile/${data}`}>{data}</Link>}</h2>
      <hr />
      <button onClick={logout}
        className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded mt-4">
        Logout
      </button>
      <button onClick={getuserdetials}
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-4">
        getuserdetails
      </button>
    </div>
  );
}