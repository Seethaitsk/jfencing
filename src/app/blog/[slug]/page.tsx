import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/common/Breadcrumb";
import SEOJsonLd from "@/components/common/SEOJsonLd";
import { constructSEO } from "@/lib/seo";
import { blogsData } from "@/data/blogs";
import { siteConfig } from "@/config/siteConfig";

interface BlogDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogsData.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: BlogDetailProps) {
  const { slug } = await params;
  const post = blogsData.find((p) => p.slug === slug) || blogsData[0];
  if (!post) return {};

  return constructSEO({
    title: `${post.title} - Jfencing Article`,
    description: post.description,
    path: `/blog/${post.slug}`,
    image: post.image,
  });
}

export default async function BlogDetailPage({ params }: BlogDetailProps) {
  const { slug } = await params;
  const post = blogsData.find((p) => p.slug === slug) || blogsData[0];

  if (!post) {
    notFound();
  }

  const relatedPosts = blogsData.filter((p) => p.slug !== post.slug).slice(0, 3);
  // Fill up related posts to 3 items if needed
  const fallbackRelated = [
    {
      slug: "how-to-choose-the-right-fencing",
      title: "Navigating UK Fence Height Limits & Boundary Laws in 2026",
      category: "Legal & Permits",
      date: "Aug 04, 2026",
      readTime: "4 Min Read",
      image: "/images/residential_fence.png",
      description: "Everything you need to know about boundary limits and party wall agreements.",
    },
    {
      slug: "fencing-for-industrial-properties",
      title: "Smart Gate Motors: Solar Panels vs. Mains Power Breakdown",
      category: "Gate Automation",
      date: "Jul 28, 2026",
      readTime: "5 Min Read",
      image: "/images/ss3.png",
      description: "How 24V solar backup systems keep gates working during winter grid outages.",
    },
    {
      slug: "fencing-for-industrial-properties",
      title: "Anti-Cut 358 Mesh vs. Steel Palisade: Security Audit",
      category: "Commercial",
      date: "Jul 19, 2026",
      readTime: "7 Min Read",
      image: "/images/commercial_fence.png",
      description: "Analyzing cutting resistance and delay times for high-risk corporate sites.",
    },
  ];

  return (
    <>
      <SEOJsonLd
        type="Article"
        data={{
          headline: post.title,
          description: post.description,
          image: post.image ? [siteConfig.domain + post.image] : [],
          datePublished: post.date,
          author: {
            "@type": "Person",
            name: post.author.name,
          },
        }}
      />

      {/* Inner Hero Section */}
      <section className="inner-hero py-12 md:py-16 px-4 md:px-8 text-white relative">
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          {/* Breadcrumbs at Top */}
          <div className="flex items-center justify-center gap-2 mb-4 text-xs text-gray-400 font-medium">
            <Link href="/" className="breadcrumb-link text-white hover:text-brand-orange transition-colors">
              Home
            </Link>
            <span>
              <i className="fas fa-chevron-right text-[10px] text-brand-orange" />
            </span>
            <Link href="/blog" className="breadcrumb-link text-white hover:text-brand-orange transition-colors">
              Blog
            </Link>
            <span>
              <i className="fas fa-chevron-right text-[10px] text-brand-orange" />
            </span>
            <span className="text-brand-orange font-bold">Article Details</span>
          </div>

          <div className="inline-flex items-center gap-2 bg-brand-orange/15 border border-brand-orange/30 text-brand-orange px-4 py-1 rounded-full text-xs font-extrabold uppercase tracking-widest mb-4">
            <i className="fas fa-tree text-brand-orange" />
            {post.category || "Timber & Material Engineering"}
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight mb-6">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-gray-300 font-medium">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-brand-orange text-white flex items-center justify-center font-bold text-xs shadow-md">
                {post.author.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <span className="text-white font-bold">{post.author.name}</span>
            </div>
            <span>•</span>
            <span>
              <i className="far fa-calendar-alt text-brand-orange mr-1" /> {post.date}
            </span>
            <span>•</span>
            <span>
              <i className="far fa-clock text-brand-orange mr-1" /> {post.readTime}
            </span>
          </div>
        </div>
      </section>

      {/* Main Article & Sidebar Container */}
      <main className="py-12 md:py-16 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Main Column (Article Content) */}
          <div className="lg:col-span-8">
            {/* Featured Article Cover Image */}
            <div className="rounded-3xl overflow-hidden shadow-2xl border border-gray-200 mb-8 relative">
              <div className="relative w-full h-[380px] sm:h-[460px]">
                <Image
                  src={post.image || "/images/wooden_fence.png"}
                  alt={post.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="bg-brand-dark text-gray-400 text-xs py-3 px-6 border-t border-white/10 flex flex-wrap justify-between items-center gap-2">
                <span>Figure 1: Custom horizontal Western Red Cedar boundary with UV oil satin finish.</span>
                <span className="text-brand-orange font-bold flex items-center gap-1.5">
                  <i className="fas fa-location-dot" /> Installed in Surrey, UK
                </span>
              </div>
            </div>

            {/* Article Prose Content */}
            <article className="article-content text-gray-700 leading-relaxed text-base sm:text-lg bg-white rounded-3xl p-6 sm:p-8 md:p-10 border border-gray-200/80 shadow-sm">
              <p className="text-lg font-medium text-gray-800 leading-relaxed mb-6">
                When planning a high-end estate boundary or residential privacy perimeter, the question inevitably arises:{" "}
                <strong>Should you invest in natural Western Red Cedar timber, or opt for engineered composite panels?</strong>
              </p>
              <p className="mb-6">
                Both options offer world-class curb appeal, but their chemical composition, thermal reaction to rain and sun, and 30-year lifecycle economics vary drastically. In this guide, our structural team breaks down the engineering facts.
              </p>

              <h2 className="text-2xl font-black text-brand-dark mt-8 mb-4">
                1. Structural Integrity & Natural Thujaplicins in Cedar
              </h2>
              <p className="mb-4">
                Western Red Cedar (<em>Thuja plicata</em>) contains natural organic chemical preservatives known as{" "}
                <strong>thujaplicins</strong>. These naturally occurring compounds give cedar its signature aroma while conferring built-in resistance to wood-boring insects, fungi, and microbial rot.
              </p>
              <p className="mb-6">
                When properly harvested with clear heartwood grading, cedar maintains an exceptional strength-to-weight ratio. It does not easily sag under its own weight and can comfortably span 6 to 8-foot bays when anchored into 4x4 or 5x5 structural posts.
              </p>

              <blockquote className="my-8 p-6 rounded-2xl bg-brand-orange/5 border-l-4 border-brand-orange text-brand-dark font-medium italic text-base sm:text-lg">
                &quot;Unlike standard pressure-treated pine which often warps within 18 months, slow-grown Western Red Cedar contains tight grain fibers that minimize thermal cupping and twisting by over 70%.&quot;
              </blockquote>

              <h2 className="text-2xl font-black text-brand-dark mt-8 mb-4">
                2. The Evolution of Co-Extruded Composite Fencing
              </h2>
              <p className="mb-4">
                Modern second-generation composite fencing is manufactured using a co-extrusion process. Recycled wood flour is bonded with high-density polyethylene (HDPE) and enveloped in a 360-degree protective polymer cap:
              </p>
              <ul className="space-y-2 mb-6 list-disc list-inside text-gray-700">
                <li>
                  <strong>Zero Painting or Staining:</strong> The color pigment is locked directly inside the polymer matrix.
                </li>
                <li>
                  <strong>Impervious to Moisture:</strong> Absorbs less than 0.5% water, preventing freeze-thaw cracking during harsh winters.
                </li>
                <li>
                  <strong>Interlocking Tongue-and-Groove:</strong> Creates a complete light-blocking privacy seal with sound-dampening acoustic benefits.
                </li>
              </ul>

              <div className="my-8 rounded-2xl overflow-hidden border border-gray-200 shadow-md">
                <div className="relative w-full h-72">
                  <Image
                    src="/images/ss.png"
                    alt="Acoustic composite privacy fencing"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="bg-gray-100 p-4 text-xs text-gray-600 font-medium">
                  Figure 2: Multi-layer tongue-and-groove acoustic panels installed for highway noise reduction.
                </div>
              </div>

              <h2 className="text-2xl font-black text-brand-dark mt-8 mb-4">
                3. Direct Side-by-Side Comparison
              </h2>

              <div className="overflow-x-auto my-6 rounded-2xl border border-gray-200 shadow-sm">
                <table className="w-full text-left text-sm">
                  <thead className="bg-brand-dark text-white text-xs uppercase">
                    <tr>
                      <th className="py-4 px-5">Factor</th>
                      <th className="py-4 px-5 text-brand-orange">Western Red Cedar</th>
                      <th className="py-4 px-5 text-brand-orange">Capped Composite</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 text-gray-700 font-medium">
                    <tr className="bg-white">
                      <td className="py-3.5 px-5 font-bold text-brand-dark">Lifespan</td>
                      <td className="py-3.5 px-5">25 – 30 Years (maintained)</td>
                      <td className="py-3.5 px-5">30 – 35+ Years</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="py-3.5 px-5 font-bold text-brand-dark">Maintenance</td>
                      <td className="py-3.5 px-5">Stain every 3 years</td>
                      <td className="py-3.5 px-5">Hose wash twice annually</td>
                    </tr>
                    <tr className="bg-white">
                      <td className="py-3.5 px-5 font-bold text-brand-dark">Tactile Feel</td>
                      <td className="py-3.5 px-5">100% Organic Natural Grain</td>
                      <td className="py-3.5 px-5">Realistic Embossed Grain</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="py-3.5 px-5 font-bold text-brand-dark">Initial Cost</td>
                      <td className="py-3.5 px-5">Moderate - High</td>
                      <td className="py-3.5 px-5">High</td>
                    </tr>
                    <tr className="bg-white">
                      <td className="py-3.5 px-5 font-bold text-brand-dark">30-Yr Total Cost</td>
                      <td className="py-3.5 px-5">Higher due to stains/labor</td>
                      <td className="py-3.5 px-5">Lower (Near zero upkeep)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2 className="text-2xl font-black text-brand-dark mt-8 mb-4">
                4. Expert Verdict: Which Should You Choose?
              </h2>
              <p className="mb-4">
                If your architectural vision calls for natural organic warmth, custom artisanal carpentry, and an authentic wood aroma, <strong>Western Red Cedar</strong> remains the timeless gold standard.
              </p>
              <p>
                However, if you prioritize maximum low-maintenance living, zero recurring staining costs, and acoustic highway isolation, <strong>modern co-extruded composite</strong> provides superior long-term value.
              </p>
            </article>

            {/* Social Share Toolbar */}
            <div className="mt-8 p-6 bg-white rounded-3xl border border-gray-200/80 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs font-black uppercase tracking-wider text-brand-dark flex items-center gap-2">
                <i className="fas fa-share-nodes text-brand-orange" /> Share This Technical Guide:
              </span>
              <div className="flex items-center gap-3">
                <a
                  href="https://api.whatsapp.com/send?text=Check%20out%20this%20fencing%20guide%20by%20Jfencing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-emerald-500 text-white flex items-center justify-center text-sm shadow hover:scale-105 transition-transform"
                >
                  <i className="fab fa-whatsapp" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center text-sm shadow hover:scale-105 transition-transform"
                >
                  <i className="fab fa-facebook-f" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-xl bg-sky-500 text-white flex items-center justify-center text-sm shadow hover:scale-105 transition-transform"
                >
                  <i className="fab fa-twitter" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-xl bg-blue-700 text-white flex items-center justify-center text-sm shadow hover:scale-105 transition-transform"
                >
                  <i className="fab fa-linkedin-in" />
                </a>
              </div>
            </div>

            {/* Author Biography Card */}
            <div className="mt-8 bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/80 shadow-sm flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <div className="w-20 h-20 rounded-2xl bg-brand-orange text-white flex items-center justify-center text-3xl font-black shrink-0 shadow-lg shadow-brand-orange/30">
                {post.author.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="text-xl font-black text-brand-dark">{post.author.name}</h3>
                  <span className="bg-brand-orange/10 text-brand-orange text-[10px] font-extrabold px-3 py-0.5 rounded-full uppercase">
                    {post.author.role || "Master Artisan"}
                  </span>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed mb-3">
                  David has over 16 years of expertise in timber architectural fencing, Western Red Cedar grading, and structural wood preservation across residential and heritage landscapes.
                </p>
                <div className="text-xs font-bold text-brand-orange flex items-center gap-2">
                  <i className="fas fa-award" /> Certified by the Master Guild of Timber Craftsmen
                </div>
              </div>
            </div>

            {/* Leave a Reply / Consultation Form */}
            <section className="mt-8 bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/80 shadow-sm">
              <h3 className="text-2xl font-black text-brand-dark mb-1">Have Questions on Material Selection?</h3>
              <p className="text-xs text-gray-500 mb-6">
                Leave a question for our engineering crew or request a tailored material specification sample.
              </p>

              <form className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-brand-dark uppercase tracking-wider mb-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="John Smith"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs text-brand-dark focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-brand-dark uppercase tracking-wider mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="john@example.com"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs text-brand-dark focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-brand-dark uppercase tracking-wider mb-1">
                    Your Question / Project Scope
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe your fencing project or material question..."
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs text-brand-dark focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
                  />
                </div>
                <button type="submit" className="btn-pill btn-pill-orange text-xs">
                  Submit Inquiry
                  <span className="btn-icon-wrapper w-6 h-6">
                    <i className="fas fa-paper-plane text-[10px] text-white" />
                  </span>
                </button>
              </form>
            </section>
          </div>

          {/* Right Sidebar Column */}
          <aside className="lg:col-span-4 space-y-8">
            {/* Search Widget */}
            <div className="bg-white rounded-3xl p-6 border border-gray-200/80 shadow-sm">
              <h4 className="text-sm font-extrabold text-brand-dark uppercase tracking-wider mb-4 flex items-center gap-2">
                <i className="fas fa-magnifying-glass text-brand-orange" /> Search Guides
              </h4>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search timber, composite, rules..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-4 pr-10 py-3 text-xs text-brand-dark focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
                />
                <button className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-orange text-sm">
                  <i className="fas fa-arrow-right" />
                </button>
              </div>
            </div>

            {/* Popular Articles Widget */}
            <div className="bg-white rounded-3xl p-6 border border-gray-200/80 shadow-sm">
              <h4 className="text-sm font-extrabold text-brand-dark uppercase tracking-wider mb-5 flex items-center gap-2">
                <i className="fas fa-fire text-brand-orange" /> Popular Guides
              </h4>
              <div className="space-y-4">
                <Link href="/blog/how-to-choose-the-right-fencing" className="flex items-center gap-4 group">
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0">
                    <Image
                      src="/images/residential_fence.png"
                      alt="UK Height Limits"
                      fill
                      className="object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold text-brand-orange block uppercase mb-1">
                      Legal & Permits
                    </span>
                    <h5 className="text-xs font-bold text-brand-dark group-hover:text-brand-orange transition-colors leading-snug line-clamp-2">
                      Navigating UK Fence Height Limits & Boundary Laws 2026
                    </h5>
                  </div>
                </Link>
                <Link
                  href="/blog/fencing-for-industrial-properties"
                  className="flex items-center gap-4 group border-t border-gray-100 pt-4"
                >
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0">
                    <Image
                      src="/images/ss3.png"
                      alt="Smart Gates"
                      fill
                      className="object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold text-brand-orange block uppercase mb-1">
                      Gate Automation
                    </span>
                    <h5 className="text-xs font-bold text-brand-dark group-hover:text-brand-orange transition-colors leading-snug line-clamp-2">
                      Smart Gate Motors: Solar Panels vs. Mains Breakdown
                    </h5>
                  </div>
                </Link>
                <Link
                  href="/blog/fencing-for-industrial-properties"
                  className="flex items-center gap-4 group border-t border-gray-100 pt-4"
                >
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0">
                    <Image
                      src="/images/commercial_fence.png"
                      alt="358 Anti-Cut Mesh"
                      fill
                      className="object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold text-brand-orange block uppercase mb-1">
                      Commercial
                    </span>
                    <h5 className="text-xs font-bold text-brand-dark group-hover:text-brand-orange transition-colors leading-snug line-clamp-2">
                      Anti-Cut 358 Mesh vs. Steel Palisade: Security Audit
                    </h5>
                  </div>
                </Link>
              </div>
            </div>

            {/* Consultation Banner CTA Widget */}
            <div className="bg-brand-dark rounded-3xl p-7 text-white text-center relative overflow-hidden shadow-xl border border-white/10">
              <div className="w-12 h-12 rounded-2xl bg-brand-orange text-white flex items-center justify-center text-xl mx-auto mb-4 shadow-lg shadow-brand-orange/30">
                <i className="fas fa-calculator" />
              </div>
              <h4 className="text-xl font-black mb-2">Need a Custom Layout Estimate?</h4>
              <p className="text-xs text-gray-400 leading-relaxed mb-6">
                Speak directly with an on-site master fencing engineer today for a complimentary blueprint review.
              </p>
              <a
                href="https://api.whatsapp.com/send?phone=264813278786&text=Hi%20I%20need%20a%20fencing%20estimate"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill btn-pill-orange w-full text-center flex items-center justify-between text-xs py-3"
              >
                <span>Get Instant WhatsApp Quote</span>
                <span className="btn-icon-wrapper w-6 h-6">
                  <i className="fab fa-whatsapp text-white text-xs" />
                </span>
              </a>
            </div>

            {/* Categories Widget */}
            <div className="bg-white rounded-3xl p-6 border border-gray-200/80 shadow-sm">
              <h4 className="text-sm font-extrabold text-brand-dark uppercase tracking-wider mb-4 flex items-center gap-2">
                <i className="fas fa-folder-open text-brand-orange" /> Categories
              </h4>
              <ul className="space-y-2.5 text-xs font-bold text-gray-700">
                <li className="flex justify-between items-center p-2 rounded-xl bg-gray-50 hover:bg-brand-orange/10 hover:text-brand-orange transition-colors cursor-pointer">
                  <span>Timber Craft & Cedar</span>
                  <span className="bg-brand-orange text-white text-[10px] px-2 py-0.5 rounded-full font-black">
                    12
                  </span>
                </li>
                <li className="flex justify-between items-center p-2 rounded-xl bg-gray-50 hover:bg-brand-orange/10 hover:text-brand-orange transition-colors cursor-pointer">
                  <span>Smart Gate Automation</span>
                  <span className="bg-brand-orange text-white text-[10px] px-2 py-0.5 rounded-full font-black">
                    08
                  </span>
                </li>
                <li className="flex justify-between items-center p-2 rounded-xl bg-gray-50 hover:bg-brand-orange/10 hover:text-brand-orange transition-colors cursor-pointer">
                  <span>Commercial Security</span>
                  <span className="bg-brand-orange text-white text-[10px] px-2 py-0.5 rounded-full font-black">
                    15
                  </span>
                </li>
                <li className="flex justify-between items-center p-2 rounded-xl bg-gray-50 hover:bg-brand-orange/10 hover:text-brand-orange transition-colors cursor-pointer">
                  <span>UK Permits & Regulations</span>
                  <span className="bg-brand-orange text-white text-[10px] px-2 py-0.5 rounded-full font-black">
                    06
                  </span>
                </li>
              </ul>
            </div>
          </aside>
        </div>

        {/* Related Technical Guides Full Width Section */}
        <section className="mt-20 pt-12 border-t border-gray-200">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-xs font-extrabold text-brand-orange uppercase tracking-wider block">
                Continue Learning
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-brand-dark">Related Technical Guides</h2>
            </div>
            <Link
              href="/blog"
              className="text-xs font-black text-brand-orange flex items-center gap-1.5 hover:underline"
            >
              View All Articles <i className="fas fa-arrow-right text-[10px]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {fallbackRelated.map((rel, idx) => (
              <article
                key={idx}
                className="bg-white rounded-3xl overflow-hidden border border-gray-200 shadow-md hover:shadow-2xl transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="h-48 overflow-hidden relative">
                    <Image
                      src={rel.image}
                      alt={rel.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-brand-dark/80 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full">
                      {rel.category}
                    </span>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-3 text-xs font-bold text-gray-400 mb-2">
                      <span>{rel.date}</span>
                      <span>•</span>
                      <span>{rel.readTime}</span>
                    </div>
                    <h3 className="text-base font-black text-brand-dark mb-2 leading-snug group-hover:text-brand-orange transition-colors">
                      <Link href={`/blog/${rel.slug}`}>{rel.title}</Link>
                    </h3>
                    <p className="text-xs text-gray-500 leading-relaxed">{rel.description}</p>
                  </div>
                </div>
                <div className="p-5 pt-0">
                  <Link
                    href={`/blog/${rel.slug}`}
                    className="text-xs font-extrabold text-brand-orange flex items-center gap-2 group-hover:translate-x-1 transition-transform"
                  >
                    Read Full Guide <i className="fas fa-arrow-right text-[10px]" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
