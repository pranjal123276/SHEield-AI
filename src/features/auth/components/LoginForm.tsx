"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { FirebaseError } from "firebase/app";

import Button from "@/components/ui/button";
import SocialLogin from "./SocialLogin";
import PasswordInput from "./PasswordInput";
import {
  loginSchema,
  LoginFormData,
} from "@/schemas/login.schema";

import { AuthService } from "@/services/auth.service";

export default function LoginForm() {
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      setIsLoading(true);

      const userCredential = await AuthService.login(
        data.email,
        data.password
      );

      if (!userCredential.user.emailVerified) {
        toast.error(
          "Please verify your email before logging in."
        );

        return;
      }

      toast.success("Login Successful!");

      router.push("/dashboard");
    } catch (error: unknown) {
      if (error instanceof FirebaseError) {
        switch (error.code) {
          case "auth/invalid-credential":
            toast.error("Invalid email or password.");
            break;

          case "auth/user-not-found":
            toast.error("User not found.");
            break;

          case "auth/wrong-password":
            toast.error("Incorrect password.");
            break;

          default:
            toast.error(error.message);
        }
      } else {
        toast.error("Login failed.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6"
    >
      {/* Email */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Email
        </label>

        <input
          type="email"
          {...register("email")}
          placeholder="Enter your email"
          className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        {errors.email && (
          <p className="mt-1 text-sm text-red-500">
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Password */}
      <PasswordInput
  id="password"
  label="Password"
  registration={register("password")}
  error={errors.password}
/>

      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 text-sm text-slate-600">
          <input
            type="checkbox"
            className="rounded border-slate-300"
          />
          Remember me
        </label>

        <Link
          href="/auth/forgot-password"
          className="text-sm font-medium text-blue-600 hover:underline"
        >
          Forgot Password?
        </Link>
      </div>

      <Button
        type="submit"
        isLoading={isLoading}
      >
        Login
      </Button>

      <SocialLogin />

      <p className="text-center text-sm text-slate-600">
        Don&apos;t have an account?{" "}
        <Link
          href="/auth/signup"
          className="font-semibold text-blue-600 hover:underline"
        >
          Sign Up
        </Link>
      </p>
    </form>
  );
}