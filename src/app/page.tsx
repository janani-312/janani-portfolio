import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Github, Instagram, Linkedin } from "lucide-react";

export default function Home() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col-reverse gap-12 px-4 py-16 sm:px-6 md:grid md:grid-cols-[3fr_2fr] md:items-center md:py-24 lg:px-8">
      {/* Left: text content */}
      <section className="space-y-6">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-rose-400">
          {"<"}learning intelligence, artificial & otherwise{"/>"}
        </p>

        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Janani Venkatesh
        </h1>

        <p className="max-w-xl text-base text-slate-300 sm:text-lg">
          I build, debug, sleep, repeat. This site is a living notebook as much as
          it is a portfolio. 
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <Button asChild size="lg">
            <Link href="/posts">Read the blog</Link>
          </Button>

          <Button variant="outline" size="lg" asChild>
            {/* Swap this href when you have a real resume URL */}
            <Link href="/JANANI VENKATESH RESUME.pdf"
                  target="_blank"
                  rel="noopener noreferrer">View résumé</Link>
          </Button>
        </div>

        {/* Contact icons */}
        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-400">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
            Find me
          </span>

          <div className="flex gap-2">
            <Button variant="outline" size="icon" asChild>
              <a
                href="https://github.com/janani-312"
                target="_blank"
                rel="noreferrer"
              >
                <Github className="h-4 w-4" />
              </a>
            </Button>

            <Button variant="outline" size="icon" asChild>
              <a
                href="https://www.instagram.com/jananiven_03"
                target="_blank"
                rel="noreferrer"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </Button>

            <Button variant="outline" size="icon" asChild>
              <a
                href="https://www.linkedin.com/in/janani-venkatesh-85801432a"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-4 text-sm text-slate-400">
          <span>
            most of this is me figuring things out
          </span>

          <span className="hidden md:inline">
            <br />right now i'm:
              <br />• juggling college, code, and curiosity
              <br />• turning ideas into small working projects
              <br />• documenting my thinking
          </span>
        </div>
      </section>

      {/* Right: image */}
      <section className="flex justify-center md:justify-end">
        <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl bg-gradient-to-tr from-rose-500/20 via-rose-400/40 to-fuchsia-500/40 p-1 shadow-xl">
          <div className="relative h-full w-full overflow-hidden rounded-2xl">
            <Image
              src="/coder.png"
              alt="Janani Venkatesh"
              fill
              className="object-cover scale-110"
              priority
            />
          </div>
        </div>
      </section>
    </main>
  );
}
