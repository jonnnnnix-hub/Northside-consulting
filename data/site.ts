import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight,
  Bot,
  Cloud,
  CreditCard,
  Gauge,
  Globe,
  HeartHandshake,
  Layers3,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Workflow
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  summary: string;
  deliverables: string[];
  tech: string[];
  idealClient: string;
  pricingLabel: string;
  ctaLabel: string;
  featured: boolean;
  icon: LucideIcon;
};

export const siteConfig = {
  name: "Northline Labs",
  shortDescription: "AI-enabled software, automation, and web systems for growing SMBs.",
  description:
    "Northline Labs builds custom software, automation workflows, websites, and e-commerce systems for growing businesses in Los Angeles and beyond.",
  tagline: "We build the systems that move your business forward.",
  location: "Los Angeles, CA",
  serviceArea: "Los Angeles + remote",
  email: "hello@northlinelabs.com",
  phone: "(323) 555-0148",
  responseTime: "We respond within 4 business hours.",
  nav: [
    { href: "/services", label: "Services" },
    { href: "/case-studies", label: "Case Studies" },
    { href: "/pricing", label: "Pricing" },
    { href: "/blog", label: "Resources" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" }
  ],
  social: [
    { href: "https://www.linkedin.com", label: "LinkedIn" },
    { href: "https://www.instagram.com", label: "Instagram" },
    { href: "https://x.com", label: "X" }
  ],
  trustBadges: [
    "Trusted by 50+ SMB operators",
    "4.9/5 client satisfaction",
    "30-day launch guarantee",
    "React, Shopify, AWS, HubSpot"
  ],
  stats: [
    { value: "73%", label: "Average reduction in manual admin time" },
    { value: "$1.2M+", label: "Revenue influenced by shipped digital systems" },
    { value: "48 hrs", label: "Typical time to first strategic recommendation" },
    { value: "92%", label: "Project clients that continue into support retainers" }
  ],
  values: [
    {
      title: "Clarity beats jargon",
      description: "We explain technology in business terms and make tradeoffs explicit from day one.",
      icon: Sparkles
    },
    {
      title: "Outcomes over outputs",
      description: "Every build is measured against speed, revenue, efficiency, or customer experience improvements.",
      icon: Gauge
    },
    {
      title: "Systems that scale",
      description: "We build foundations you can grow on, not quick fixes that force a rebuild six months later.",
      icon: Layers3
    },
    {
      title: "Partnership, not handoff",
      description: "Northline Labs is designed around long-term support, iteration, and proactive advice.",
      icon: HeartHandshake
    }
  ],
  team: [
    {
      name: "Jordan Hale",
      role: "Founder & Systems Strategist",
      bio: "Jordan translates messy operational problems into clean software roadmaps, helping owners see where automation and better digital systems create immediate leverage."
    },
    {
      name: "Maya Chen",
      role: "Lead Product Engineer",
      bio: "Maya leads the technical build process across custom apps, storefronts, integrations, and cloud deployments, with a bias toward shipping quickly and cleanly."
    },
    {
      name: "Andre Castillo",
      role: "Growth Systems Lead",
      bio: "Andre connects site performance, lead generation, analytics, and retention into a single conversion engine so every build supports long-term growth."
    }
  ],
  testimonials: [
    {
      quote:
        "Northline Labs replaced three manual processes, rebuilt our booking flow, and gave us a backend we actually trust. We saved 18 hours a week in the first month.",
      author: "Elena Morales",
      role: "Owner, Belmont Dental Group"
    },
    {
      quote:
        "We hired them for a storefront redesign and kept them on retainer because they kept finding revenue leaks we had missed for years.",
      author: "Chris Patel",
      role: "Founder, Oakwell Goods"
    },
    {
      quote:
        "They made our business feel modern. Faster reporting, fewer mistakes, and a clear roadmap for what to automate next.",
      author: "Rina Alvarez",
      role: "Operations Director, Harbor Home Services"
    },
    {
      quote:
        "The difference was the strategy. We didn’t get a prettier website. We got a better operating system for the business.",
      author: "Noah Kim",
      role: "Managing Partner, Caldera Legal Support"
    }
  ],
  pricingTiers: [
    {
      name: "Project-Based",
      tagline: "For one-time builds, launches, and redesigns.",
      bestFor: "MVPs, redesigns, focused system upgrades",
      included: "Scoped project with fixed deliverables, timeline, and launch support.",
      support: "30-day post-launch support",
      startingAt: "$5,000 per project",
      cta: "Get a Quote"
    },
    {
      name: "Growth Partner",
      tagline: "For businesses that need momentum every month.",
      bestFor: "Growing teams that need ongoing development and strategic support",
      included: "Monthly hours for development, design, strategy, and quarterly roadmap reviews.",
      support: "10–20 hours/month ongoing support",
      startingAt: "$2,500/month",
      cta: "Most Popular — Start Here"
    },
    {
      name: "Enterprise Retainer",
      tagline: "For established businesses that need a dedicated technical partner.",
      bestFor: "Established businesses that need priority access and steady delivery",
      included: "Dedicated hours, SLA-backed response times, roadmap planning, proactive recommendations.",
      support: "30–60 hours/month with priority queue",
      startingAt: "$6,000/month",
      cta: "Let's Talk"
    }
  ],
  faqs: [
    {
      question: "What if I need more hours than my retainer includes?",
      answer:
        "We bill overages at 1.25x the effective hourly rate so you can keep moving without renegotiating the entire agreement. If overages become consistent, we recommend upgrading the retainer."
    },
    {
      question: "Can I pause my retainer?",
      answer:
        "Yes. Retainers can be paused with advance notice. We keep the architecture context, backlog, and documentation organized so restarting is clean and fast."
    },
    {
      question: "What counts toward support hours?",
      answer:
        "Support hours cover bug fixes, enhancements, UX improvements, automation tweaks, reporting, analytics reviews, testing, and strategic guidance tied to your stack."
    },
    {
      question: "How quickly do you respond?",
      answer:
        "Project clients receive same-business-day replies. Retainer clients get priority response windows tied to their engagement level, with enterprise retainers receiving the fastest SLA-backed support."
    },
    {
      question: "Do I own the code and assets?",
      answer:
        "Yes. Once project invoices are paid, you own the custom code and design assets created for your engagement unless a third-party license says otherwise."
    }
  ],
  comparisonRows: [
    {
      label: "Strategic roadmap",
      diy: "You define everything yourself",
      freelancer: "Usually limited to the brief you hand over",
      us: "We diagnose the business problem and plan the right system"
    },
    {
      label: "Speed to launch",
      diy: "Slow and inconsistent",
      freelancer: "Depends on one person’s availability",
      us: "Structured delivery with milestones and clear accountability"
    },
    {
      label: "System reliability",
      diy: "High risk of brittle workarounds",
      freelancer: "Varies widely by skill set",
      us: "Production-minded architecture, testing, and support"
    },
    {
      label: "Ongoing support",
      diy: "Internal burden",
      freelancer: "Often unavailable post-launch",
      us: "Built into our business model through retainers"
    }
  ],
  process: [
    {
      title: "Discovery Call",
      description: "We learn how your business actually runs, what is breaking, and what success should look like."
    },
    {
      title: "Strategy & Proposal",
      description: "You get a clear roadmap, timeline, investment, and recommended engagement model."
    },
    {
      title: "Build & Launch",
      description: "We move fast, share progress visibly, and refine the solution with your feedback."
    },
    {
      title: "Ongoing Partnership",
      description: "We stay close after launch with support, optimization, and the next roadmap layer."
    }
  ]
};

export const services: Service[] = [
  {
    slug: "custom-micro-services",
    title: "Custom Micro-Services",
    summary: "Backend tools, integrations, and API-driven workflows that eliminate repetitive manual work.",
    deliverables: [
      "Custom APIs and internal business tools",
      "CRM, billing, and data-source integrations",
      "Workflow automations and event-driven logic",
      "Operational dashboards and reporting layers"
    ],
    tech: ["Node.js", "Next.js", "Supabase", "PostgreSQL", "REST APIs", "OpenAI"],
    idealClient: "Businesses with disconnected tools, duplicated admin work, or reporting bottlenecks.",
    pricingLabel: "Starting from $7,500",
    ctaLabel: "Book a Systems Review",
    featured: true,
    icon: Workflow
  },
  {
    slug: "website-design-development",
    title: "Website Design & Development",
    summary: "Fast, modern, conversion-focused sites built to turn interest into qualified conversations.",
    deliverables: [
      "Messaging strategy and conversion-focused information architecture",
      "Premium responsive UI design",
      "CMS-ready builds and analytics instrumentation",
      "Landing pages for campaigns and local SEO"
    ],
    tech: ["Next.js", "Tailwind CSS", "Framer Motion", "MDX", "Vercel"],
    idealClient: "SMBs whose current site is underperforming, outdated, or hurting credibility.",
    pricingLabel: "Starting from $5,000",
    ctaLabel: "See Website Options",
    featured: true,
    icon: Globe
  },
  {
    slug: "e-commerce-solutions",
    title: "E-Commerce Solutions",
    summary: "Custom storefronts and commerce workflows optimized for conversion, fulfillment, and repeat revenue.",
    deliverables: [
      "Storefront redesigns and migration strategy",
      "Checkout and conversion optimization",
      "Inventory and fulfillment systems",
      "Lifecycle and retention automation"
    ],
    tech: ["Shopify", "Stripe", "Klaviyo", "GA4", "Headless Commerce"],
    idealClient: "Retail and product brands that need a smoother buying experience and better operational flow.",
    pricingLabel: "Starting from $8,500",
    ctaLabel: "Talk Through Your Store",
    featured: true,
    icon: ShoppingBag
  },
  {
    slug: "business-process-automation",
    title: "Business Process Automation",
    summary: "Operational systems that reclaim time, reduce errors, and make teams less dependent on spreadsheets.",
    deliverables: [
      "Process audits and automation maps",
      "Internal forms, approvals, and routing workflows",
      "AI-assisted classification and triage tools",
      "Scheduling, reminder, and follow-up automation"
    ],
    tech: ["Zapier", "Make", "HubSpot", "Notion", "OpenAI", "Airtable"],
    idealClient: "Service businesses that are growing faster than their operations can keep up.",
    pricingLabel: "Custom quote",
    ctaLabel: "Find Your Bottlenecks",
    featured: false,
    icon: Bot
  },
  {
    slug: "cloud-infrastructure",
    title: "Cloud & Infrastructure",
    summary: "Hosting, security, performance, and deployment systems designed to stay fast and dependable.",
    deliverables: [
      "Deployment architecture and environments",
      "Performance optimization and observability",
      "Security hardening and access management",
      "Infrastructure documentation and support playbooks"
    ],
    tech: ["AWS", "Vercel", "Cloudflare", "GitHub Actions", "Monitoring"],
    idealClient: "Companies that need stable, secure systems without hiring an in-house platform team.",
    pricingLabel: "Retainer or project scope",
    ctaLabel: "Review My Stack",
    featured: false,
    icon: Cloud
  },
  {
    slug: "ongoing-support-optimization",
    title: "Ongoing Support & Optimization",
    summary: "A retainer model built for continuous improvement, technical stability, and proactive advice.",
    deliverables: [
      "Priority fixes and monthly improvement sprints",
      "A/B testing and conversion optimization",
      "Analytics review and decision support",
      "Quarterly planning and roadmap management"
    ],
    tech: ["GA4", "Clarity", "Stripe", "CMS", "Custom analytics"],
    idealClient: "Businesses that want a strategic partner, not a one-time vendor.",
    pricingLabel: "From $2,500/month",
    ctaLabel: "Explore Retainers",
    featured: true,
    icon: ShieldCheck
  }
];

export const painPoints = [
  "You are duct-taping six tools together and none of them talk to each other.",
  "Your website still looks like a placeholder while your competitors keep getting more polished.",
  "Manual admin work is eating hours every week that should be spent on growth.",
  "You hired a freelancer once and ended up with half-finished work and no support plan."
];

export const techLogoNames = ["Next.js", "Shopify", "AWS", "HubSpot", "Stripe", "OpenAI"];

export const blogCategories = ["Case Studies", "Industry Insights", "Tech Tips", "Business Growth"];

export const outcomeHighlights = [
  {
    title: "Faster operations",
    description: "Automate intake, invoicing, reporting, and customer follow-up so your team stops chasing repetitive tasks.",
    icon: Gauge
  },
  {
    title: "Smarter customer journeys",
    description: "Turn websites and storefronts into conversion systems that reflect how your business actually sells.",
    icon: ArrowUpRight
  },
  {
    title: "Better decision support",
    description: "Bring scattered business data into one place so you can see what is working and what needs attention.",
    icon: CreditCard
  }
];
