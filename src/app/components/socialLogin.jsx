"use client";

import { signIn, useSession } from "next-auth/react";
import { redirect, useRouter } from "next/navigation";
import { useEffect } from "react";
import toast from "react-hot-toast";
import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

const SocialLogin = ({ action = "sign in" }) => {

    const session = useSession();
    const router = useRouter();

    const handleSocialLogin = (providerName) => {
       signIn(providerName);
    }

    useEffect( ()=>{
        if(session?.status === "authenticated") {
        router.push('/');
        toast.success("Login Succesfull")
        }
    },[session.status, router])

  return (
    <div className="mt-7">
      <div className="relative flex items-center">
        <div className="h-px flex-1 bg-slate-200" />
        <span className="px-3 text-sm text-slate-400">Or {action} with</span>
        <div className="h-px flex-1 bg-slate-200" />
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => handleSocialLogin('google')}
          className="btn h-12 border border-slate-200 bg-white text-slate-700 shadow-none transition hover:border-slate-300 hover:bg-slate-50"
        >
          <FcGoogle size={22} aria-hidden="true" />
          <span>Google</span>
        </button>

        <button
          type="button"
          onClick={() =>handleSocialLogin('github')}
          className="btn h-12 border border-slate-200 bg-white text-slate-700 shadow-none transition hover:border-slate-300 hover:bg-slate-50"
        >
          <FaGithub size={22} aria-hidden="true" />
          <span>GitHub</span>
        </button>
      </div>
    </div>
  );
};

export default SocialLogin;