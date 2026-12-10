import type { Metadata } from "next";
import Button from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center pt-32">
      <div className="container-x">
        <p className="eyebrow">404 / Not found</p>
        <h1 className="display mt-6 text-[clamp(3rem,8vw,7rem)] text-ivory">This room isn&rsquo;t on the plan.</h1>
        <p className="mt-6 max-w-md text-[15px] leading-[1.8] text-muted">The page you were looking for has moved or never existed.</p>
        <div className="mt-10 flex flex-wrap gap-8">
          <Button href="/">Back to home</Button>
          <Button href="/portfolio" variant="text">View portfolio</Button>
        </div>
      </div>
    </section>
  );
}
