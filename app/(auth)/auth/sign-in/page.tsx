import React from 'react'
import Image from 'next/image'
import SignInFormClient from "@/modules/auth/componenets/sign-in-form-client"
import { auth } from '@/auth'
import { redirect } from 'next/navigation'

const Page = async () => {
   
  const session = await auth();

  if (session) {
    redirect("/");
  }
  return (
    <>
    <Image src={"/login.svg"} alt='Login-Image' height={250}  width={250} className='m-6 object-cover'/>
     <SignInFormClient/>
    </>
  )
}

export default Page