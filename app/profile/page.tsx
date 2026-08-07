"use client";
import axios from "axios";
import Link from "next/link";
import {toast} from "react-hot-toast";
import {useRouter} from "next/navigation";

export default function ProfilePage() {
  const router = useRouter();

  const logout = async () => {
    try{
      await axios.get("/api/users/logout");
      toast.success("login successfully");
      router.push("/login");
    } catch (error : any){
        console.log(error.message);
        toast.error("Logout failed. Please try again.");
  }
  }
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white">
      <h1 className="text-4xl font-bold mb-4">Profile Page</h1>
      <p className="text-lg">Welcome to your profile!</p>
      <hr />
      <button onClick={logout}
      className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded mt-4">
        Logout
      </button>
    </div>
  );
}