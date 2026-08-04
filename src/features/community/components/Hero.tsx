import { PAGE_TITLE, PAGE_DESCRIPTION } from "../constants";

export default function Hero() {
  return (
    <div className="rounded-3xl bg-gradient-to-r from-pink-600 to-purple-600 p-8 text-white">
      <h1 className="text-4xl font-bold">{PAGE_TITLE}</h1>

      <p className="mt-3 text-pink-100">
        {PAGE_DESCRIPTION}
      </p>
    </div>
  );
}