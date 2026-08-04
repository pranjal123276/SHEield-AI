"use client";
import { FirebaseError } from "firebase/app";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import SocialLogin from "./SocialLogin";
import Button from "@/components/ui/button";
import PasswordInput from "./PasswordInput";
import {
  signupSchema,
  SignupFormData,
} from "@/schemas/signup.schema";

import { AuthService } from "@/services/auth.service";

export default function SignupForm() {
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: SignupFormData) => {
    try {
      setIsLoading(true);

      await AuthService.signup(data.email, data.password);

      toast.success(
        "Account created successfully! Please verify your email."
      );

      router.push("/auth/login");
    } catch (error: unknown) {
      if (error instanceof FirebaseError){
         toast.error(error.message);
      }else{
         toast.error("Something went wrong");
      }
     
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5"
    >
      {/* Full Name */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Full Name
        </label>

        <input
          {...register("fullName")}
          placeholder="Enter your full name"
          className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        {errors.fullName && (
          <p className="mt-1 text-sm text-red-500">
            {errors.fullName.message}
          </p>
        )}
      </div>

      {/* Email */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Email
        </label>

        <input
          type="email"
          {...register("email")}
          placeholder="Enter your email"
          className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        {errors.email && (
          <p className="mt-1 text-sm text-red-500">
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Phone */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Phone Number
        </label>

        <input
          type="tel"
          {...register("phone")}
          placeholder="Enter your phone number"
          className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        {errors.phone && (
          <p className="mt-1 text-sm text-red-500">
            {errors.phone.message}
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

      {/* Confirm Password */}
      <PasswordInput
  id="confirmPassword"
  label="Confirm Password"
  placeholder="Confirm your password"
  registration={register("confirmPassword")}
  error={errors.confirmPassword}
/>

      {/* Terms */}
      <div>
        <label className="flex items-start gap-3 text-sm text-slate-600">
          <input
            type="checkbox"
            {...register("acceptTerms")}
            className="mt-1"
          />

          <span>
            I agree to the{" "}
            <Link
              href="/terms"
              className="font-medium text-blue-600 hover:underline"
            >
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy"
              className="font-medium text-blue-600 hover:underline"
            >
              Privacy Policy
            </Link>
          </span>
        </label>

        {errors.acceptTerms && (
          <p className="mt-1 text-sm text-red-500">
            {errors.acceptTerms.message}
          </p>
        )}
      </div>

      {/* Button */}
      <Button
        type="submit"
        isLoading={isLoading}
      >
        Create Account
      </Button>

      <SocialLogin />

      <p className="text-center text-sm text-slate-600">
        Already have an account?{" "}
        <Link
          href="/auth/login"
          className="font-semibold text-blue-600 hover:underline"
        >
          Login
        </Link>
      </p>
    </form>
  );
}