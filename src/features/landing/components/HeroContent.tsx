import HeroButtons from "./HeroButton";
import HeroStats from "./HeroStats";
// import Test from "./HeroStats";
export default function HeroContent() {
  return (
    <div className="space-y-8">
      {/* Badge */}
      <div className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
        🛡️ AI-Powered Womens Safety Platform
      </div>

      {/* Heading */}
      <div className="space-y-4">
        <h1 className="font-heading text-4xl font-bold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
          Learn.
          <span className="text-blue-600"> Prepare.</span>
          <br />
          Protect.
        </h1>

        <p className="max-w-xl text-lg leading-8 text-slate-600">
          SHEield AI empowers women with AI guidance, emergency assistance,
          self-defense learning, safe journey tracking, multilingual support,
          and voice-first safety features—all in one platform.
        </p>
      </div>

      <HeroButtons />

      <HeroStats />
      {/* <Test /> */}
    </div>
  );
}