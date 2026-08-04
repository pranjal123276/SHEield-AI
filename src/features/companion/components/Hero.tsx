import {
  COMPANION_TITLE,
  COMPANION_DESCRIPTION,
} from "../constants";

export default function Hero() {
  return (
    <section className="space-y-3">
      <h1 className="text-3xl font-bold">
        {COMPANION_TITLE}
      </h1>

      <p className="text-muted-foreground">
        {COMPANION_DESCRIPTION}
      </p>
    </section>
  );
}