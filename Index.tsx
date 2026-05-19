import SEO from "@/components/SEO";
import { Link } from "react-router-dom";
import {
  ArrowRight, Check, Star, Palette, Code, TrendingUp, Globe,
  Users, Award, Clock, Zap, MessageSquare, ChevronDown, ChevronRight,
  BarChart3, Layers, Target, Shield
} from "lucide-react";
import { useState } from "react";

// ─── JSON-LD structured data ────────────────────────────────────────────────
const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ProfessionalService"],
  name: "NM Creatives",
  description:
    "NM Creatives is a design-driven digital agency in Sydney, Australia. We specialise in brand design, custom web development, social media advertising, and copywriting for small and medium businesses.",
  url: "https://www.nmcreatives.com",
  logo: "https://www.nmcreatives.com/favicon.png",
  image: "https://www.nmcreatives.com/favicon.png",
  telephone: "+61423976921",
  email: "nate@nmcreatives.com",
  foundingDate: "2023",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Sydney",
    addressRegion: "NSW",
    addressCountry: "AU",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -33.8688,
    longitude: 151.2093,
  },
  areaServed: [
    { "@type": "City", name: "Sydney" },
    { "@type": "State", name: "New South Wales" },
    { "@type": "Country", name: "Australia" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Digital Agency Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Brand Design" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Web Development" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Social Media Advertising" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Copywriting" } },
    ],
  },
  sameAs: [
    "https://twitter.com/NMCreatives",
    "https://www.instagram.com/nmcreatives",
    "https://www.linkedin.com/company/nm-creatives",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    telephone: "+61423976921",
    email: "nate@nmcreatives.com",
    areaServed: "AU",
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "NM Creatives",
  url: "https://www.nmcreatives.com",
  description:
    "Sydney-based digital agency specialising in brand design, web development, social media ads, and copywriting.",
  publisher: { "@type": "Organization", name: "NM Creatives" },
};

// ─── Static data ─────────────────────────────────────────────────────────────
const services = [
  {
    icon: Palette,
    title: "Brand Design",
    description:
      "A strong brand is your most valuable asset. We craft logos, visual systems, and brand guidelines that make your business instantly recognisable and trusted.",
    href: "/services/brand-design",
    highlight: "Logo · Identity · Guidelines",
  },
  {
    icon: Code,
    title: "Web Development",
    description:
      "Custom, fast-loading websites built to convert visitors into customers. Every site is responsive, SEO-optimised, and designed to represent your brand at its best.",
    href: "/services/web-development",
    highlight: "Responsive · Fast · Optimised",
  },
  {
    icon: TrendingUp,
    title: "Meta Ads Management",
    description:
      "Strategic Facebook and Instagram advertising campaigns designed to generate qualified leads and grow your revenue — without the guesswork.",
    href: "/services/social-outreach",
    highlight: "Facebook · Instagram · Results",
  },
  {
    icon: Globe,
    title: "Copywriting",
    description:
      "Words that sell. From website copy to email sequences and ad scripts, we write content that speaks directly to your audience and drives action.",
    href: "/services/copywriting",
    highlight: "Web Copy · Ads · Email",
  },
];

const stats = [
  { value: "20+", label: "Projects Delivered", icon: Award },
  { value: "10+", label: "Happy Clients", icon: Users },
  { value: "3+", label: "Years Experience", icon: Clock },
  { value: "100%", label: "Client Satisfaction", icon: Star },
];

const process = [
  {
    step: "01",
    title: "Discovery Call",
    description:
      "We start with a free 30-minute strategy call to understand your business goals, target audience, and current challenges. No sales pitch — just clarity.",
  },
  {
    step: "02",
    title: "Strategy & Planning",
    description:
      "Based on what we learn, we build a tailored plan covering scope, timeline, deliverables, and success metrics. You'll know exactly what you're getting.",
  },
  {
    step: "03",
    title: "Design & Build",
    description:
      "Our team gets to work — designing, developing, writing, and refining. You stay involved through feedback rounds so the final product is exactly right.",
  },
  {
    step: "04",
    title: "Launch & Grow",
    description:
      "We launch your project and don't disappear. Ongoing support, reporting, and optimisation ensure your investment continues to deliver results.",
  },
];

const testimonials = [
  {
    quote:
      "NM Creatives completely transformed our online presence. Since launching the new site, our enquiry rate has more than doubled. The team was professional, fast, and genuinely cared about our results.",
    author: "Sarah K.",
    role: "Founder, Sustainable Fashion Brand",
    rating: 5,
  },
  {
    quote:
      "We'd tried other agencies before and were disappointed. NM Creatives actually delivered — our Meta Ads campaign brought in more qualified leads in the first month than the whole previous quarter.",
    author: "James T.",
    role: "Director, SaaS Startup",
    rating: 5,
  },
  {
    quote:
      "The rebrand was exactly what we needed. Our customers constantly compliment how professional and trustworthy our brand looks now. It's opened doors with bigger clients we couldn't reach before.",
    author: "Michelle R.",
    role: "CEO, Consultancy Firm",
    rating: 5,
  },
];

const faqs = [
  {
    question: "How much does a website typically cost?",
    answer:
      "Website projects typically start from $2,500 AUD for a clean, professional 5-page site and scale based on complexity, features, and content requirements. We provide fixed-price quotes upfront so there are no surprises. Book a free call and we'll give you an accurate estimate within 24 hours.",
  },
  {
    question: "How long does a project take?",
    answer:
      "A brand identity project typically takes 2–3 weeks. A website build takes 3–6 weeks. Social media ad campaigns can be live within 5–7 business days of kickoff. Timelines depend on scope and how quickly you can provide feedback — we'll agree on a clear timeline before we start.",
  },
  {
    question: "Do you work with businesses outside Sydney?",
    answer:
      "Absolutely. We work with clients across Australia and internationally. Our process is built for remote collaboration — video calls, shared documents, and real-time feedback tools mean distance isn't a barrier to great work.",
  },
  {
    question: "What happens if I'm not happy with the work?",
    answer:
      "We offer revision rounds built into every project, and our Meta Ads management comes with a 30-day performance guarantee — if you don't see measurable results in the first 30 days, we'll work for free until you do. We're only satisfied when you are.",
  },
  {
    question: "Do you offer ongoing support after launch?",
    answer:
      "Yes. All website clients can access ongoing maintenance and support plans. Ad management clients receive monthly reporting, strategy calls, and continuous campaign optimisation. We're a long-term partner, not a one-off vendor.",
  },
  {
    question: "Can you help with just one service, or do I need to buy a package?",
    answer:
      "You can engage us for any single service — brand design, web development, copywriting, or ads management — with no obligation to use others. That said, many clients find that combining services (e.g., a rebrand + new website) produces significantly better results and is more cost-effective.",
  },
];

const portfolioProjects = [
  {
    category: "Web Development",
    title: "Creative Agency Website",
    outcome: "2× enquiry rate after launch",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700&h=440&fit=crop",
    tags: ["React", "SEO", "Custom Design"],
  },
  {
    category: "Brand Design",
    title: "Sustainability Brand Identity",
    outcome: "Full brand refresh — logo to guidelines",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=700&h=440&fit=crop",
    tags: ["Logo", "Guidelines", "Assets"],
  },
  {
    category: "Meta Ads",
    title: "SaaS User Acquisition",
    outcome: "40% lower cost per lead in month 1",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&h=440&fit=crop",
    tags: ["Facebook", "Instagram", "Retargeting"],
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────
function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border last:border-b-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start justify-between gap-4 py-5 text-left"
        aria-expanded={open}
      >
        <span className="text-base font-semibold text-foreground leading-snug">{question}</span>
        <ChevronDown
          className={`w-5 h-5 text-muted-foreground flex-shrink-0 mt-0.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="pb-5">
          <p className="text-muted-foreground leading-relaxed text-sm">{answer}</p>
        </div>
      )}
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
const Index = () => {
  return (
    <>
      <SEO
        title="Web Design & Digital Marketing Agency Sydney | NM Creatives"
        description="NM Creatives is a Sydney-based digital agency offering brand design, custom web development, Meta ads management, and copywriting for Australian businesses. Book a free strategy call."
        path="/"
        jsonLd={[localBusinessJsonLd, websiteJsonLd]}
      />

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden pt-16 pb-24 md:pt-24 md:pb-32"
        aria-label="Hero"
      >
        {/* Background glow */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full opacity-10"
          style={{
            background:
              "radial-gradient(ellipse at center, hsl(195 70% 55%) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />

        <div className="relative max-w-[1200px] mx-auto px-6 md:px-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 mb-8 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-medium text-primary">Sydney-based digital agency</span>
          </div>

          <div className="max-w-3xl animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.06] tracking-tight mb-6">
              <span className="block text-foreground">Grow Your Business</span>
              <span
                className="block"
                style={{
                  background: "linear-gradient(135deg, hsl(195 70% 60%) 0%, hsl(214 74% 60%) 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                With Bold Creative
              </span>
            </h1>

            <p className="text-xl text-muted-foreground leading-relaxed mb-8 max-w-2xl">
              We're a results-driven digital agency in Sydney helping Australian businesses stand out
              online — through strategic brand design, high-converting websites, and Meta advertising
              that actually generates leads.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/pricing?page=booking"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold text-base hover:brightness-110 hover:-translate-y-0.5 transition-all shadow-lg shadow-primary/25"
              >
                Book a Free Strategy Call
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-border text-foreground font-semibold text-base hover:border-muted-foreground transition-all"
              >
                View Our Work
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Trust micro-signals */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-8 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-primary" /> No lock-in contracts
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-primary" /> 30-day results guarantee on ads
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-primary" /> Free strategy call
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ────────────────────────────────────────────────────── */}
      <section className="py-10 border-y border-border bg-card/50" aria-label="Agency statistics">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center">
            {stats.map((stat, i) => (
              <div key={stat.label} className="animate-fade-in" style={{ animationDelay: `${i * 0.08}s` }}>
                <div className="text-4xl font-extrabold text-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ─────────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28" aria-label="Our services" id="services">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14 animate-fade-in">
            <p className="text-primary font-semibold uppercase tracking-widest text-xs mb-3">
              What We Do
            </p>
            <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-4 leading-tight">
              Services Built to Drive Growth
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              From brand identity to paid advertising, every service we offer is designed with one
              goal: measurable business growth for our clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, i) => (
              <Link
                key={service.title}
                to={service.href}
                className="group relative bg-card border border-border rounded-2xl p-8 hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${i * 0.1 + 0.2}s` }}
              >
                <div className="flex items-start gap-4 mb-5">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-primary/70 uppercase tracking-wider mb-1">
                      {service.highlight}
                    </div>
                    <h3 className="text-xl font-bold text-foreground">{service.title}</h3>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed text-sm mb-5">
                  {service.description}
                </p>
                <div className="flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:gap-3 transition-all">
                  Learn more
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary transition-colors"
            >
              View all services <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── PORTFOLIO HIGHLIGHTS ─────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-card/40 border-y border-border" aria-label="Portfolio highlights" id="portfolio">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-lg animate-fade-in">
              <p className="text-primary font-semibold uppercase tracking-widest text-xs mb-3">
                Our Work
              </p>
              <h2 className="text-4xl md:text-5xl font-extrabold text-foreground leading-tight">
                Real Projects. Real Results.
              </h2>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors animate-fade-in flex-shrink-0"
              style={{ animationDelay: "0.2s" }}
            >
              View all projects <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {portfolioProjects.map((project, i) => (
              <article
                key={project.title}
                className="group bg-card border border-border rounded-2xl overflow-hidden hover:-translate-y-1 transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${i * 0.1 + 0.2}s` }}
              >
                <div className="relative overflow-hidden aspect-[16/10]">
                  <img
                    src={project.image}
                    alt={`${project.title} — NM Creatives project`}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    width={700}
                    height={440}
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-background/80 backdrop-blur-sm text-foreground">
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-foreground text-base mb-2">{project.title}</h3>
                  <p className="text-sm text-primary font-semibold mb-3">↗ {project.outcome}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-muted text-muted-foreground">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ──────────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28" aria-label="How we work" id="process">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14 animate-fade-in">
            <p className="text-primary font-semibold uppercase tracking-widest text-xs mb-3">
              How We Work
            </p>
            <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-4 leading-tight">
              From Brief to Launch — Clearly
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              We've refined our process to be straightforward and low-friction so you always know
              what's happening and what comes next.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((step, i) => (
              <div
                key={step.step}
                className="relative bg-card border border-border rounded-2xl p-7 animate-fade-in"
                style={{ animationDelay: `${i * 0.1 + 0.2}s` }}
              >
                {/* Connector line (desktop) */}
                {i < process.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden lg:block absolute top-10 left-full w-6 h-px bg-border z-10"
                  />
                )}
                <div className="text-5xl font-extrabold text-primary/15 mb-4 leading-none">
                  {step.step}
                </div>
                <h3 className="text-lg font-bold text-foreground mb-3">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/pricing?page=booking"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold hover:brightness-110 hover:-translate-y-0.5 transition-all shadow-lg shadow-primary/25"
            >
              Start with a Free Call
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY US ───────────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-card/40 border-y border-border" aria-label="Why choose NM Creatives">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div className="animate-fade-in">
              <p className="text-primary font-semibold uppercase tracking-widest text-xs mb-3">
                Why NM Creatives
              </p>
              <h2 className="text-4xl md:text-5xl font-extrabold text-foreground leading-tight mb-6">
                We Care About<br />Your Results, Not<br />Just Deliverables
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Too many agencies hand over a website or run some ads and disappear. We stay invested
                in your success — tracking performance, optimising campaigns, and treating your
                business as if it were our own.
              </p>
              <div className="space-y-4">
                {[
                  {
                    icon: Target,
                    title: "Results-First Approach",
                    desc: "Every decision is driven by what will best grow your business — not what looks impressive in a presentation.",
                  },
                  {
                    icon: Shield,
                    title: "Transparent & Accountable",
                    desc: "Fixed-price quotes, clear timelines, and regular updates. No surprises, no excuses.",
                  },
                  {
                    icon: Zap,
                    title: "Speed Without Sacrifice",
                    desc: "We move fast without cutting corners. Most projects launch within 3–6 weeks from kick-off.",
                  },
                  {
                    icon: BarChart3,
                    title: "Data-Driven Decisions",
                    desc: "From ad spend to website copy, everything we do is informed by data and refined over time.",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground mb-0.5">{item.title}</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats card cluster */}
            <div
              className="grid grid-cols-2 gap-4 animate-fade-in"
              style={{ animationDelay: "0.2s" }}
            >
              {[
                { value: "2×", label: "Average enquiry rate increase for web clients", color: "primary" },
                { value: "40%", label: "Average reduction in cost-per-lead for ad clients", color: "blue" },
                { value: "< 6 wks", label: "Average project turnaround from kickoff to launch", color: "primary" },
                { value: "100%", label: "Client satisfaction — we don't stop until you're happy", color: "blue" },
              ].map((item, i) => (
                <div
                  key={item.label}
                  className="bg-card border border-border rounded-2xl p-6 flex flex-col justify-between"
                >
                  <div
                    className="text-4xl font-extrabold mb-3"
                    style={{ color: item.color === "primary" ? "hsl(195 70% 60%)" : "hsl(214 74% 65%)" }}
                  >
                    {item.value}
                  </div>
                  <p className="text-sm text-muted-foreground leading-snug">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28" aria-label="Client testimonials" id="testimonials">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14 animate-fade-in">
            <p className="text-primary font-semibold uppercase tracking-widest text-xs mb-3">
              What Clients Say
            </p>
            <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-4 leading-tight">
              Trusted By Growing Businesses
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <blockquote
                key={t.author}
                className="bg-card border border-border rounded-2xl p-7 flex flex-col justify-between animate-fade-in"
                style={{ animationDelay: `${i * 0.1 + 0.2}s` }}
              >
                <div>
                  <div className="flex gap-1 mb-5">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-foreground/90 leading-relaxed italic mb-6 text-sm">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <footer className="border-t border-border pt-5">
                  <p className="font-semibold text-foreground text-sm">{t.author}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{t.role}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-card/40 border-y border-border" aria-label="Frequently asked questions" id="faq">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-14">
            <div className="animate-fade-in">
              <p className="text-primary font-semibold uppercase tracking-widest text-xs mb-3">
                FAQ
              </p>
              <h2 className="text-4xl md:text-5xl font-extrabold text-foreground leading-tight mb-6">
                Common Questions
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Still not sure? Browse the most common questions below, or{" "}
                <Link to="/pricing?page=booking" className="text-primary hover:underline">
                  book a free call
                </Link>{" "}
                and we'll answer anything you have.
              </p>
              <Link
                to="/pricing?page=booking"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:brightness-110 transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                Ask Us Directly
              </Link>
            </div>
            <div
              className="bg-card border border-border rounded-2xl px-6 animate-fade-in"
              style={{ animationDelay: "0.15s" }}
            >
              {faqs.map((faq) => (
                <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────────────────── */}
      <section
        className="relative py-20 md:py-28 overflow-hidden"
        aria-label="Call to action"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-5"
          style={{
            background:
              "radial-gradient(ellipse at 60% 50%, hsl(195 70% 55%) 0%, transparent 60%)",
          }}
        />
        <div className="relative max-w-[1200px] mx-auto px-6 md:px-10 text-center">
          <div className="max-w-2xl mx-auto animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 mb-6">
              <Layers className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Free strategy call — no obligation</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight mb-6">
              Ready to Grow Your<br />Business Online?
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-10 text-lg">
              Book a free 30-minute strategy call with our team. We'll review your current situation,
              identify the biggest opportunities, and give you a clear plan — whether you work with
              us or not.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/pricing?page=booking"
                className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-full bg-primary text-primary-foreground font-bold text-base hover:brightness-110 hover:-translate-y-0.5 transition-all shadow-lg shadow-primary/30"
              >
                Book My Free Call
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/pricing?page=packages"
                className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-full border border-border text-foreground font-semibold text-base hover:border-muted-foreground transition-all"
              >
                View Pricing
              </Link>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              No lock-in contracts · 30-day results guarantee · Based in Sydney, serving Australia-wide
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Index;
