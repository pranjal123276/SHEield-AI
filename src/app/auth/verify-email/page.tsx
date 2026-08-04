import AuthLayout from "@/features/auth/components/AuthLayout";
import AuthCard from "@/features/auth/components/AuthCard";
import EmailVerification from "@/features/auth/components/EmailVerification";

export default function VerifyEmailPage() {
  return (
    <AuthLayout>
      <AuthCard>
        <EmailVerification />
      </AuthCard>
    </AuthLayout>
  );
}