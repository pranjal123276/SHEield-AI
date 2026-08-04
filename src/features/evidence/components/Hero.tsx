import { PAGE_DESCRIPTION, PAGE_TITLE } from "../constants";

export default function Hero() {
  return (
    <section className="space-y-3">
      <h1 className="text-3xl font-bold">
        {PAGE_TITLE}
      </h1>

      <p className="text-muted-foreground">
        {PAGE_DESCRIPTION}
      </p>
    </section>
  );
}