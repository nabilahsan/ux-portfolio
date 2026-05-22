import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { SiteHeader } from "@/components/site-header";
import { TestimonialsSection } from "@/components/testimonials-section";
import { Separator } from "@/components/ui/separator";
import { about } from "@/lib/content";

export const metadata: Metadata = {
  title: about.title,
  description:
    "I've helped eight early-stage startups turn their ideas into successful products.",
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            {about.headline}
          </h1>
          <div className="mt-8 max-w-2xl space-y-4 text-muted-foreground">
            {about.intro.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>

          <figure className="mt-12 max-w-2xl">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-muted">
              <Image
                src={about.speaking.image}
                alt="Speaking at Side Project Society"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 672px"
              />
            </div>
            <figcaption className="mt-3 text-sm text-muted-foreground">
              {about.speaking.caption}{" "}
              <a
                href={about.speaking.eventUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground underline underline-offset-2"
              >
                {about.speaking.event}
              </a>{" "}
              {about.speaking.suffix}
            </figcaption>
          </figure>
        </section>

        <section className="bg-muted/40 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-2xl font-semibold tracking-tight">
              {about.personal.heading}
            </h2>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              {about.personal.body}
            </p>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {about.personal.images.map((src) => (
                <div
                  key={src}
                  className="relative aspect-square overflow-hidden rounded-lg bg-muted"
                >
                  <Image
                    src={src}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 200px"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <Separator />

        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <h2 className="text-3xl font-semibold tracking-tight">
            My Professional Experience
          </h2>
          <div className="mt-10 space-y-10">
            {about.experience.map((job) => (
              <article
                key={`${job.title}-${job.company}`}
                className="grid gap-4 border-b pb-10 last:border-0 last:pb-0 md:grid-cols-[240px_1fr]"
              >
                <div>
                  <h3 className="text-lg font-semibold">{job.title}</h3>
                  {"companyUrl" in job && job.companyUrl ? (
                    <Link
                      href={job.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block text-sm font-medium text-foreground underline-offset-2 hover:underline"
                    >
                      {job.company}
                    </Link>
                  ) : (
                    <p className="mt-1 text-sm font-medium">{job.company}</p>
                  )}
                  <p className="mt-1 text-sm text-muted-foreground">
                    {job.dates}
                  </p>
                </div>
                <p className="text-muted-foreground">{job.description}</p>
              </article>
            ))}
          </div>
        </section>

        <TestimonialsSection />
      </main>
    </>
  );
}
