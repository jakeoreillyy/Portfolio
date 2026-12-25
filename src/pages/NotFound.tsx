import { Link } from "react-router-dom";
import { accentButton } from "../lib/styles";

export default function NotFound() {
  return (
    <section className="px-6 pt-32 pb-24 sm:pt-40">
      <div className="mx-auto w-full max-w-3xl">
        <h1 className="font-display text-[clamp(2.5rem,6.5vw,4.5rem)] leading-[0.98] tracking-[-0.04em] text-balance">
          Page not found.
        </h1>
        <p className="mt-6 text-muted">There is nothing at this address.</p>
        <Link to="/" className={`${accentButton} mt-8`}>
          Back to the home page
        </Link>
      </div>
    </section>
  );
}
