import Hero from "@/features/community/components/Hero";
import CommunityFeed from "@/features/community/components/CommunityFeed";

export default function CommunityPage() {
  return (
    <div className="space-y-8">
      <Hero />
      <CommunityFeed />
    </div>
  );
}