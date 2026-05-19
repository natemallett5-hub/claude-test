import { Code, Palette, TrendingUp, Globe, CheckCircle, ArrowRight, Star } from "lucide-react";
import SEO from "@/components/SEO";
import { Link } from "react-router-dom";

const servicesJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "NM Creatives Digital Agency Services",
  description: "Brand design, web development, Meta ads management, and copywriting services for Australian businesses.",
  url: "https://www.nmcreatives.com/services",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      item: {
        "@type": "Service",
        name: "Brand Design",
        url: "https://www.nmcreatives.com/services/brand-design",
        description: "Logo design, visual identity, brand guidelines, and creative direction for Australian businesses.",
        provider: { "@type": "Organization", name: "NM Creatives" },
        areaServed: "AU",
      },
    },
    {
      "@type": "ListItem",
      position: 2,
      item: {
        "@type": "Service",
        name: "Web Development",
        url: "https://www.nmcreatives.com/services/web-development",
        description: "Custom responsive websites and web applications built for performance, SEO, and conversions.",
        provider: { "@type": "Organization", name: "NM Creatives" },
        areaServed: "AU",
      },
    },
    {
      "@type": "ListItem",
      position: 3,
      item: {
        "@type": "Service",
        name: "Meta Ads Management",
        url: "https://www.nmcreatives.com/services/social-outreach",
        description: "Facebook and Instagram advertising campaigns designed to generate qualified leads and grow revenue.",
        provider: { "@type": "Organization", name: "NM Creatives" },
        areaServed: "AU",
      },
    },
    {
      "@type": "ListItem",
      position: 4,
      item: {
        "@type": "Service",
        name: "Copywriting",
        url: "https://www.nmcreatives.com/services/copywriting",
        description: "Conversion-focused website copy, ad scripts, email sequences, and brand voice development.",
        provider: { "@type": "Organization", name: "NM Creatives" },
        areaServed: "AU",
      },
    },
  ],
};

const services = [
  {
    icon: Palette,
    title: "Brand Design",
    tagline: "Build a brand that earns instant trust",
    description:
      "Your brand is far more than a logo. It's the complete visual and emotional experience people have when they interact with your business. A professional, cohesive brand identity communicates credibility, builds recognition, and sets you apart from competitors who look interchangeable.",
    description2:
      "Our brand design process starts with understanding your business, your customers, and your competitive landscape. We then translate those insights into a visual identity that's distinctive, versatile, and built to last — one that works across your website, social media, printed materials, and every other customer touchpoint.",
    features: [
      "Logo design with multiple format files",
      "Full colour palette and typography system",
      "Brand guidelines document",
      "Business card and stationery design",
      "Social media brand asset suite",
      "Brand strategy and positioning workshop",
    ],
    href: "/services/brand-design",
    color: "text-purple-400",
    bgColor: "bg-purple-400/10",
  },
  {
    icon: Code,
    title: "Web Development",
    tagline: "Websites that work as hard as you do",
    description:
      "Your website is your most important marketing asset. It works 24/7, it's often the first impression potential clients have of your business, and it's where buying decisions get made. A slow, confusing, or outdated website loses you customers every single day.",
    description2:
      "We build custom websites using modern technologies that load fast, rank well in search engines, and guide visitors toward becoming customers. Every site we build is fully responsive (looks perfect on mobile, tablet, and desktop), built for SEO from the ground up, and designed to reflect your brand accurately and professionally.",
    features: [
      "Custom responsive design (mobile-first)",
      "SEO-optimised structure and page speed",
      "Content management system (CMS) integration",
      "Contact forms and lead capture",
      "Google Analytics and tracking setup",
      "12 months of technical support included",
    ],
    href: "/services/web-development",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: TrendingUp,
    title: "Meta Ads Management",
    tagline: "Qualified leads on a predictable schedule",
    description:
      "Facebook and Instagram advertising, when done correctly, is one of the most powerful tools available to small and medium businesses. The ability to reach your exact target customer based on location, interests, demographics, and behaviour means you can generate consistent, qualified leads without wasting budget on people who'll never buy.",
    description2:
      "We manage the entire process — from audience research and campaign strategy to creative development, testing, and ongoing optimisation. We're transparent with results, and every campaign is measured against clear KPIs. Our 30-day performance guarantee means if you don't see results, we keep working until you do.",
    features: [
      "Campaign strategy and audience research",
      "Ad creative design and copywriting",
      "A/B testing and continuous optimisation",
      "Retargeting campaigns and funnel strategy",
      "Weekly performance reports",
      "30-day results guarantee",
    ],
    href: "/services/social-outreach",
    color: "text-orange-400",
    bgColor: "bg-orange-400/10",
  },
  {
    icon: Globe,
    title: "Copywriting",
    tagline: "Words that connect, persuade, and convert",
    description:
      "Great design gets attention. Great copy keeps it — and converts it. Whether it's your website homepage, your ad headlines, your email sequences, or your product descriptions, the words you use directly determine how many visitors become customers.",
    description2:
      "Our copywriters combine an understanding of your audience with proven persuasion principles to craft content that speaks directly to your ideal customer's needs and motivations. We write in your brand's voice so everything feels authentic and consistent — not generic or corporate.",
    features: [
      "Website and landing page copy",
      "Facebook and Instagram ad scripts",
      "Email marketing sequences",
      "Blog articles and long-form content",
      "Product and service descriptions",
      "Brand voice guide development",
    ],
    href: "/services/copywriting",
    color: "text-green-400",
    bgColor: "bg-green-400/10",
  },
];

const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Digital Agency Services Sydney — Brand Design, Web Development & Meta Ads | NM Creatives"
        description="NM Creatives offers brand design, custom web development, Meta ads management, and copywriting for Sydney businesses. Explore our services and book a free strategy call."
        path="/services"
        jsonLd={servicesJsonLd}
      />

      {/* Hero */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 pt-16 pb-16">
        <div className="max-w-3xl animate-fade-in">
          <p className="text-primary font-semibold uppercase tracking-widest text-xs mb-3">
            Our Services
          </p>
          <h1 className="text-5xl md:text-6xl font-extrabold text-foreground leading-tight mb-6">
            Everything You Need to<br />Grow Online
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
            We're a full-service digital agency in Sydney offering brand design, web development,
            social media advertising, and copywriting — all under one roof. Whether you need one
            service or all four, we can help.
          </p>
        </div>
      </div>

      {/* Services */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 pb-24 space-y-20">
        {services.map((service, i) => (
          <article
            key={service.title}
            id={service.title.toLowerCase().replace(/ /g, "-")}
            className="animate-fade-in"
            style={{ animationDelay: `${i * 0.1 + 0.2}s` }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-10 items-start">
              {/* Left: content */}
              <div>
                <div className={`w-14 h-14 rounded-2xl ${service.bgColor} flex items-center justify-center mb-5`}>
                  <service.icon className={`w-7 h-7 ${service.color}`} />
                </div>
                <p className={`text-sm font-semibold uppercase tracking-widest ${service.color} mb-2`}>
                  {service.tagline}
                </p>
                <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-5 leading-tight">
                  {service.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">{service.description}</p>
                <p className="text-muted-foreground leading-relaxed mb-7">{service.description2}</p>
                <Link
                  to={service.href}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary text-primary-foreground font-bold text-sm hover:brightness-110 hover:-translate-y-0.5 transition-all"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Right: feature list */}
              <div className="bg-card border border-border rounded-2xl p-8">
                <p className="text-sm font-bold text-foreground uppercase tracking-wider mb-5">
                  What's Included
                </p>
                <ul className="space-y-3">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <CheckCircle className={`w-5 h-5 ${service.color} flex-shrink-0 mt-0.5`} />
                      <span className="text-foreground text-sm leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {i < services.length - 1 && (
              <div className="mt-16 border-t border-border" />
            )}
          </article>
        ))}
      </div>

      {/* CTA */}
      <div className="border-t border-border bg-card/40">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-20 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
            Not Sure Which Service You Need?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto leading-relaxed">
            Book a free 30-minute strategy call and we'll help you identify the highest-impact
            opportunities for your specific business situation.
          </p>
          <Link
            to="/pricing?page=booking"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold hover:brightness-110 transition-all shadow-lg shadow-primary/25"
          >
            Book a Free Call
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Services;
