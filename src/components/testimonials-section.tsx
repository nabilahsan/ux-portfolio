import Image from "next/image";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { testimonials } from "@/lib/content";

export function TestimonialsSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <h2 className="text-center text-3xl font-semibold tracking-tight">
        Testimonials
      </h2>
      <div className="mt-10 grid items-stretch gap-6 md:grid-cols-2">
        {testimonials.map((item) => (
          <Card key={item.name} className="h-full">
            <CardHeader>
              <CardTitle className="text-lg leading-snug">{item.quote}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col">
              <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                {item.body.split("\n\n").map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-auto flex items-center gap-3 pt-6">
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
  );
}
