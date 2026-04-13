import Link from "next/link";

import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <section className="pb-24 pt-24">
      <Container className="max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">404</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950">This page is off the map.</h1>
        <p className="mt-4 text-base leading-8 text-slate-600">
          The content you were looking for either moved or was never part of the current build.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Back to home
        </Link>
      </Container>
    </section>
  );
}
