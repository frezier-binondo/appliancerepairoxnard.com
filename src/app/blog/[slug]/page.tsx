import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Phone, Calendar, Clock, CheckCircle2, ArrowLeft } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { BLOG_POSTS, getBlogPostBySlug } from "@/data/blog";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import {
  CallCtaBanner,
  CallerPrepGrid,
  DirectDispatchCard,
  RelatedLinksBox,
  RichParagraph,
} from "@/components/ConversionBlocks";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      title: post.metaTitle,
      description: post.metaDescription,
      url: `${SITE_CONFIG.domain}/blog/${post.slug}`,
      images: [{ url: post.heroImage }],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    image: post.heroImage,
    datePublished: post.publishedDate,
    author: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.domain },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_CONFIG.domain}/blog` },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `${SITE_CONFIG.domain}/blog/${post.slug}`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={[articleSchema, breadcrumbSchema]} />

      {/* Breadcrumb Bar */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-3 text-xs font-semibold text-slate-500 sm:px-6 lg:px-8">
          <Link href="/" className="hover:text-forest-700 hover:underline">
            Home
          </Link>
          <span className="mx-2 text-slate-300">&gt;</span>
          <Link href="/blog" className="hover:text-forest-700 hover:underline">
            Blog &amp; Guides
          </Link>
          <span className="mx-2 text-slate-300">&gt;</span>
          <span className="text-forest-900">{post.category}</span>
        </div>
      </div>

      {/* Article Dark Cypress Header */}
      <section className="bg-gradient-to-br from-forest-950 via-forest-900 to-forest-950 py-14 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-forest-200">
              <span className="rounded-full border border-coral-400/30 bg-coral-500/15 px-3 py-1 font-bold text-coral-300">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" /> {post.publishedDate}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" /> {post.readTime}
              </span>
            </div>

            <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
              {post.title}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              {post.excerpt}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-coral-500 to-coral-600 px-6 py-3.5 text-sm font-extrabold text-white transition-colors hover:from-coral-400 hover:to-coral-500"
              >
                <Phone className="h-4 w-4" />
                Call Local Dispatch: {SITE_CONFIG.phoneDisplay}
              </a>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-200 hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" /> Back to All Articles
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Two-Column Article + Sticky Dispatch Sidebar */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <article className="space-y-10 lg:col-span-8">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-slate-200 shadow-lg">
              <Image
                src={post.heroImage}
                alt={post.heroImageAlt}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 66vw"
              />
            </div>

            {post.sections.map((section, idx) => (
              <Reveal key={section.heading} delayMs={idx * 60}>
                <section className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
                  <h2 className="font-heading text-2xl font-extrabold text-forest-950 sm:text-3xl">
                    {section.heading}
                  </h2>

                  {section.image && (
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-slate-200">
                      <Image
                        src={section.image}
                        alt={section.imageAlt || section.heading}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 66vw"
                      />
                    </div>
                  )}

                  <div className="space-y-4">
                    {section.paragraphs.map((segs, pIdx) => (
                      <RichParagraph key={pIdx} segments={segs} />
                    ))}
                  </div>

                  {section.bullets && (
                    <div className="rounded-2xl border border-forest-200 bg-forest-50/75 p-5">
                      <ul className="space-y-2.5">
                        {section.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-600" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </section>
              </Reveal>
            ))}

            <Reveal>
              <CallerPrepGrid
                whenToCall={post.whenToCall}
                whatToHaveReady={post.whatToHaveReady}
              />
            </Reveal>
          </article>

          <aside className="lg:sticky lg:top-28 lg:col-span-4">
            <DirectDispatchCard
              ribbon="LOCAL DIAGNOSTICS"
              badge="Oxnard & Ventura County"
              title="Need Hands-On Help?"
              subtitle="When maintenance checks don't solve the symptom, call directly to speak with local scheduling."
            />
          </aside>
        </div>

        <div className="mt-14 space-y-12">
          <Reveal>
            <RelatedLinksBox
              title="Related Oxnard Services, Locations & Official Resource"
              internalLinks={post.internalLinks}
              externalLink={post.externalLink}
            />
          </Reveal>

          <Reveal>
            <CallCtaBanner
              heading="Need a Local Oxnard Technician to Inspect Your Appliance?"
              body={`Call ${SITE_CONFIG.phoneDisplay} directly for phone-only scheduling across Oxnard and Ventura County—no web forms, no delayed email queues.`}
            />
          </Reveal>
        </div>
      </div>
    </>
  );
}
