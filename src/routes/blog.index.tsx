import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { POSTS } from "@/content/posts";

const TITLE = "Blog IPTV Trimestral — Guias de Planos, Economia e Instalação 4K";
const DESCRIPTION =
  "Artigos práticos do IPTV Trimestral: comparativos entre plano mensal e 90 dias, preços em 2026, renovação sem perder favoritos e tutoriais para Smart TV.";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/blog" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Blog IPTV Trimestral",
          itemListElement: POSTS.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/blog/${p.slug}`,
            name: p.title,
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          ],
        }),
      },
    ],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <div className="pt-24">
      <div className="container-page py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Blog" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Blog IPTV Trimestral"
          title={
            <>
              Guias práticos para{" "}
              <span className="gradient-text">economizar e assistir em 4K</span>
            </>
          }
          description="Conteúdo original sobre assinatura IPTV de 90 dias, preços atualizados, renovação inteligente e configuração em Smart TV, TV Box e celular."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {POSTS.map((post) => (
            <Link
              key={post.slug}
              to="/blog/$slug"
              params={{ slug: post.slug }}
              className="group glass-card rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/45"
            >
              <div className="aspect-[16/9] overflow-hidden bg-[#18120E]">
                <img
                  src={post.image}
                  alt={post.imageAlt}
                  title={post.title}
                  loading="lazy"
                  decoding="async"
                  width={1200}
                  height={675}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  {post.category}
                </span>
                <h2 className="mt-2 font-display text-lg font-bold leading-snug text-[#FAF6F0] group-hover:text-amber-300 transition-colors">
                  {post.title}
                </h2>
                <p className="mt-2 text-sm text-[#B8A99A] line-clamp-3 flex-1">
                  {post.description}
                </p>
                <div className="mt-4 flex items-center gap-3 text-xs text-[#9C8D7E]">
                  <span>{new Date(post.date).toLocaleDateString("pt-BR", { timeZone: "UTC" })}</span>
                  <span aria-hidden="true">•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="size-3" aria-hidden="true" />{" "}
                    {post.readTime}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
