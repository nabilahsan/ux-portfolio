import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { SiteHeader } from "@/components/site-header";
import { TestimonialsSection } from "@/components/testimonials-section";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import {
  featuredCaseStudies,
  hero,
  otherProjects,
} from "@/lib/content";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section
          id="hero"
          className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
        >
          <p className="text-sm text-muted-foreground">{hero.greeting}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            {hero.headline}
          </h1>
          <div className="mt-6 max-w-2xl space-y-4 text-muted-foreground">
            {hero.bio.split("\n\n").map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </section>

        <Separator />

        <section
          id="featured"
          className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20"
        >
          <h2 className="text-center text-3xl font-semibold tracking-tight">
            Featured Case Studies
          </h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {featuredCaseStudies.map((study) => (
              <Card key={study.slug} className="overflow-hidden pt-0">
                <div className="relative aspect-[4/3] bg-muted">
                  <Image
                    src={study.image}
                    alt={study.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                </div>
                <CardHeader>
                  <Badge variant="secondary" className="w-fit">
                    {study.name}
                  </Badge>
                  <CardTitle className="text-lg leading-snug">
                    {study.description}
                  </CardTitle>
                </CardHeader>
                <CardFooter>
                  <Link
                    href={`/case-studies/${study.slug}`}
                    className={cn(
                      buttonVariants({ variant: "secondary", size: "sm" })
                    )}
                  >
                    View Case Study
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>

        <section id="projects" className="bg-muted/40 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-center text-3xl font-semibold tracking-tight">
              A few of my other projects
            </h2>
            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {otherProjects.map((project) => (
                <Card key={project.name} className="overflow-hidden pt-0">
                  <div className="relative aspect-video bg-muted">
                    <Image
                      src={project.image}
                      alt={project.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle>{project.name}</CardTitle>
                    <CardDescription className="text-base leading-relaxed">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardFooter>
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        buttonVariants({ variant: "secondary", size: "sm" })
                      )}
                    >
                      Check it out!
                      <ArrowUpRight className="ml-1 size-3.5" />
                    </a>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <TestimonialsSection />
      </main>
    </>
  );
}
