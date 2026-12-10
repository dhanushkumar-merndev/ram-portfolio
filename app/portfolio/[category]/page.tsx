import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/ui/PageHero";
import Gallery from "@/components/Gallery";
import CtaBand from "@/components/home/CtaBand";
import { breadcrumbs, ld } from "@/components/site/JsonLd";
import { byCategory, categories, siteUrl } from "@/lib/site";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

const find = (slug: string) => categories.find((c) => c.slug === slug);

export async function generateMetadata({ params }: PageProps<"/portfolio/[category]">): Promise<Metadata> {
  const { category } = await params;
  const cat = find(category);
  if (!cat) return {};
  const cover = byCategory(cat.id)[0];
  return {
    title: `${cat.label} Interior Design Portfolio`,
    description: cat.description,
    alternates: { canonical: `/portfolio/${cat.slug}` },
    openGraph: {
      url: `/portfolio/${cat.slug}`,
      title: `${cat.label} | interio_by_ram`,
      description: cat.description,
      images: [{ url: cover.src, width: cover.width, height: cover.height, alt: cover.alt }],
    },
  };
}

export default async function CategoryPage({ params }: PageProps<"/portfolio/[category]">) {
  const { category } = await params;
  const cat = find(category);
  if (!cat) notFound();
  const items = byCategory(cat.id);

  return (
    <>
      {breadcrumbs([
        { name: "Portfolio", path: "/portfolio" },
        { name: cat.label, path: `/portfolio/${cat.slug}` },
      ])}
      {ld({
        "@context": "https://schema.org",
        "@type": "ImageGallery",
        name: `${cat.label} | interio_by_ram`,
        description: cat.description,
        url: `${siteUrl}/portfolio/${cat.slug}`,
        author: { "@id": `${siteUrl}/#designer` },
        image: items.map((m) => ({ "@type": "ImageObject", contentUrl: `${siteUrl}${m.src}`, name: m.title, description: m.alt, width: m.width, height: m.height })),
      })}
      <PageHero eyebrow={cat.kicker} title={cat.title} intro={cat.intro}>
        <nav aria-label="Portfolio categories" className="mt-14 flex gap-1 overflow-x-auto border-b border-line/70 [scrollbar-width:none]">
          {categories.map((c) => {
            const on = c.slug === cat.slug;
            return (
              <Link
                key={c.slug}
                href={`/portfolio/${c.slug}`}
                aria-current={on ? "page" : undefined}
                className={`relative shrink-0 px-4 pb-4 pt-2 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors first:pl-0 ${
                  on ? "text-gold" : "text-muted hover:text-ivory"
                }`}
              >
                {c.label}
                {on && <span className="absolute inset-x-4 -bottom-px h-px bg-gold first:left-0" />}
              </Link>
            );
          })}
        </nav>
      </PageHero>

      <section className="py-14 md:py-20">
        <div className="container-x">
          <Gallery items={items} label={cat.label} wide={cat.id === "moodboards"} />
        </div>
      </section>
      <CtaBand n="04" />
    </>
  );
}
