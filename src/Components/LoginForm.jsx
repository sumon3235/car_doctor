"use client";

import Link from "next/link";
import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import SocialLogin from "@/app/components/socialLogin";

const LoginForm = () => {

  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });
      console.log(result)

      if (result?.ok) {
        toast.success("Login Succesful")
        router.push("/");
        return;
      }

      toast.error("Invalid email or password");

    } catch (error) {
      console.error("Login failed:", error);
      toast.error("Login failed. Please try again.");
    }
  }

  const [showPassword, setShowPassword] = useState(false);

  return (
    <section className="w-full rounded-2xl bg-white p-6 shadow-xl shadow-slate-200/70 sm:p-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          Welcome back
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Sign in to continue to Car Doctor.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email"
            autoComplete="email"
            required
            onInvalid={(e) => {
              e.preventDefault();
              toast.error("Please enter a valid email address");
            }}
            className="input w-full border-slate-200 bg-slate-50 px-4 text-slate-900 outline-none transition focus:border-red-400 focus:bg-white"
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              autoComplete="current-password"
              required
              className="input w-full border-slate-200 bg-slate-50 px-4 pr-12 text-slate-900 outline-none transition focus:border-red-400 focus:bg-white"
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword((isVisible) => !isVisible)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-red-500"
            >
              {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="btn w-full border-0 bg-red-500 text-base font-semibold text-white transition hover:bg-red-600"
        >
          Login
        </button>
      </form>

      <SocialLogin />

      <p className="mt-6 text-center text-sm text-slate-500">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="font-semibold text-red-500 hover:text-red-600"
        >
          Register
        </Link>
      </p>
    </section>
  );
};

export default LoginForm;
