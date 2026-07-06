import { Button } from "@/components/ui/button";
import { db } from "@/lib/db";
import UserButton from "@/modules/auth/componenets/user-button";
import Image from "next/image";
import { auth } from "@/auth";
import { redirect } from "next/navigation";






export default async function Home() {

  const session = await auth();

  if (!session) {
    redirect("/auth/sign-in");
  }
  return(
    <div className= "flex flex-col items-center justify-center h-screen bg-gray-100">
      <button>
        Get Started 
        </button> 
        <UserButton/>      
    </div>
  )
}
