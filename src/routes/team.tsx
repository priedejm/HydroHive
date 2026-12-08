import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionReveal } from "@/components/site/SectionReveal";
import { cn } from "@/lib/utils";
import { useContent, useImage, resolveImage } from "@/cms/SiteData";
import { photoAlt, photoClass, photoWidth, portraitHeight, toneClass } from "@/cms/photo";
import { contactInfo } from "@/content/defaults";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Meet the Hive · Hydro Hive" },
      {
        name: "description",
        content: "Meet Ben and Nate - the locally owned crew behind Hydro Hive Charleston.",
      },
      { property: "og:title", content: "Meet the Hive · Hydro Hive" },
      {
        property: "og:description",
        content: "The crew behind Charleston's locally owned exterior cleaning company.",
      },
      { property: "og:url", content: "/team" },
    ],
    links: [{ rel: "canonical", href: "/team" }],
  }),
  component: TeamPage,
});

function TeamPage() {
  const content = useContent();
  const team = content.team;
  const heroImage = useImage("team-hero");
  const heroLook = team.photos.hero;
  const { contact } = content.site;

  return (
    <div>
      <section className="relative bg-cream">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-20 text-center">
          <SectionReveal>
            <span className="text-xs font-bold uppercase tracking-widest text-gold">
              {team.hero.eyebrow}
            </span>
            <h1 className="mt-3 font-display text-5xl sm:text-6xl text-navy">{team.hero.title}</h1>
            <p className="mt-4 text-muted-foreground">{team.hero.sub}</p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-navy px-4 py-2 text-primary-foreground">
              <ShieldCheck className="h-4 w-4 text-gold" />
              <span className="text-sm font-semibold">
                {contact.established} · {contactInfo(contact).city}
              </span>
            </div>
          </SectionReveal>
        </div>
        <SectionReveal delay={120}>
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pb-16">
            <div className={cn("mx-auto overflow-hidden rounded-3xl shadow-lg border-4 border-white", photoWidth(heroLook.size))}>
              <img
  decoding="async"

                src={heroImage}
                alt={photoAlt(heroLook, "The Hive crew on site")}
                className={photoClass(heroLook, "w-full aspect-[4/3]", "bottom")}
              />
            </div>
          </div>
        </SectionReveal>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 space-y-20">
        {team.members.items.map((m, i) => {
          const reverse = i % 2 === 1;
          const photo = resolveImage(m.photo);
          return (
            <SectionReveal key={i}>
              <div
                className={cn(
                  "grid gap-10 items-center",
                  photo
                    ? cn(
                        "md:grid-cols-[minmax(0,340px)_1fr]",
                        reverse && "md:grid-cols-[1fr_minmax(0,340px)] md:[&>*:first-child]:order-2",
                      )
                    : "mx-auto max-w-3xl",
                )}
              >
                {/* Photo is optional: without one, the text takes the whole row. */}
                {photo && (
                <div className="mx-auto">
                    <img
 loading="lazy"
 decoding="async"

                      src={photo}
                      alt={photoAlt(m, `${m.first} - Hydro Hive crew`)}
                      className={cn(portraitHeight(m.size), "w-auto object-contain", toneClass(m))}
                    />
                </div>
                )}

                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-gold">
                    {m.role}
                  </span>
                  <h2 className="mt-2 font-display text-4xl text-navy">{m.first}</h2>
                  <div className="mt-4 space-y-4 text-muted-foreground">
                    {m.bio.map((p, k) => (
                      <p key={k}>{p}</p>
                    ))}
                  </div>
                </div>
              </div>
            </SectionReveal>
          );
        })}
      </section>

      <section className="bg-gold">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 text-center">
          <SectionReveal>
            <h2 className="font-display text-4xl text-navy">{team.story.title}</h2>
            <p className="mt-4 text-navy/85">{team.story.body}</p>
            <Button
              asChild
              className="mt-6 rounded-full bg-cta text-cta-foreground hover:bg-cta/90 h-12 px-7 font-semibold"
            >
              <Link to="/contact">{team.story.cta}</Link>
            </Button>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
}
