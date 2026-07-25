import { createFileRoute } from '@tanstack/react-router'
import { ArrowUpRight, Code2, ExternalLink, MapPin } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { profile } from '@/data/profile'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <div className="site-atmosphere min-h-svh">
      <div className="mx-auto flex min-h-svh max-w-5xl flex-col px-6 py-8 sm:px-10 sm:py-10">
        <header className="animate-rise flex items-center justify-between gap-4">
          <a
            href="/"
            className="font-display text-lg font-medium tracking-tight text-foreground"
          >
            {profile.name}
          </a>
          <nav className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild>
              <a href="#about">About</a>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <a href="#experience">Experience</a>
            </Button>
          </nav>
        </header>

        <main className="flex flex-1 flex-col justify-center py-16 sm:py-24">
          <section className="relative max-w-3xl">
            <div
              aria-hidden
              className="animate-drift pointer-events-none absolute -left-16 -top-20 size-56 rounded-full bg-primary/10 blur-3xl"
            />
            <p className="animate-rise text-sm font-medium tracking-[0.18em] text-primary uppercase">
              {profile.location}
            </p>
            <h1 className="animate-rise-delay-1 font-display mt-4 text-5xl leading-[1.05] font-semibold tracking-tight text-foreground sm:text-7xl">
              {profile.name}
            </h1>
            <p className="animate-rise-delay-2 mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
              {profile.headline}
            </p>
            <div className="animate-rise-delay-2 mt-8 flex flex-wrap items-center gap-3">
              <Button size="lg" asChild>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                  <ArrowUpRight />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Code2 />
                  GitHub
                </a>
              </Button>
            </div>
          </section>
        </main>
      </div>

      <section id="about" className="border-t border-border/70 bg-background/70">
        <div className="mx-auto grid max-w-5xl gap-10 px-6 py-16 sm:grid-cols-[1fr_1.2fr] sm:px-10 sm:py-20">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight">
              About
            </h2>
            <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="size-4" />
              {profile.location}
            </p>
          </div>
          <div className="space-y-6">
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              {profile.summary}
            </p>
            <div className="flex flex-wrap gap-2">
              {profile.skills.map((skill) => (
                <Badge key={skill} variant="secondary">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="border-t border-border/70">
        <div className="mx-auto max-w-5xl px-6 py-16 sm:px-10 sm:py-20">
          <h2 className="font-display text-3xl font-semibold tracking-tight">
            Experience
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Temporary placeholders — content will be replaced with your real
            LinkedIn / CV details.
          </p>
          <Separator className="my-8" />
          <ul className="space-y-8">
            {profile.experience.map((item) => (
              <li key={`${item.title}-${item.org}`} className="grid gap-2 sm:grid-cols-[10rem_1fr]">
                <p className="text-sm font-medium text-muted-foreground">
                  {item.period}
                </p>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm text-primary">{item.org}</p>
                  <p className="mt-2 leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="border-t border-border/70">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {profile.name} · {profile.links.website.replace('https://', '')}
          </p>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon-sm" asChild>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <ExternalLink />
              </a>
            </Button>
            <Button variant="ghost" size="icon-sm" asChild>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Code2 />
              </a>
            </Button>
          </div>
        </div>
      </footer>
    </div>
  )
}
