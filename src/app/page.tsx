import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  featuredCaseStudies,
  hero,
  otherProjects,
  testimonials,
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
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={hero.cta.connect} className={cn(buttonVariants())}>
              Let&apos;s Connect
            </Link>
            <Link
              href={hero.cta.about}
              className={cn(buttonVariants({ variant: "outline" }))}
            >
              About Me
            </Link>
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
                    className={cn(buttonVariants({ variant: "secondary", size: "sm" }))}
                  >
                    View Case Study
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>

        <section
          id="projects"
          className="bg-muted/40 py-16 sm:py-20"
        >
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

        <section
          id="testimonials"
          className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20"
        >
          <h2 className="text-center text-3xl font-semibold tracking-tight">
            Testimonials
          </h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {testimonials.map((item) => (
              <Card key={item.name}>
                <CardHeader>
                  <CardTitle className="text-lg leading-snug">
                    {item.quote}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.body}
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={48}
                      height={48}
                      className="size-12 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-sm font-semibold">{item.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.role}{" "}
                        <a
                          href={item.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline underline-offset-2 hover:text-foreground"
                        >
                          {item.company}
                        </a>
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section id="contact" className="border-t bg-muted/40 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
            <h2 className="text-3xl font-semibold tracking-tight">
              Let&apos;s Connect
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Ready to talk about your product? Book a free consultation and we
              can discuss goals, timelines, and scope.
            </p>
            <a
              href="https://calendly.com/nabilahsan/free-consultation-with-nabil-ux-design-services"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ size: "lg" }), "mt-6")}
            >
              Schedule a call
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
