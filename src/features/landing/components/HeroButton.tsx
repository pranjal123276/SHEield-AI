import PrimaryButton from "@/components/common/PrimaryButton";
import SecondaryButton from "@/components/common/SecondaryButton";

export default function HeroButtons() {
  return (
    <div className="flex flex-col gap-4 sm:flex-row">
      <PrimaryButton href="/signup">
        Get Started
      </PrimaryButton>

      <SecondaryButton href="/features">
        Explore Features
      </SecondaryButton>
    </div>
  );
}