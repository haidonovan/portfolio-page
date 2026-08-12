export const portfolioData = {
  personal: {
    name: "Alex Vance",
    role: "Senior Full-Stack Engineer & UI/UX Architect",
    tagline: "Crafting high-performance web applications with exceptional user experiences.",
    bio: "I'm a passionate software engineer with over 6 years of experience building modern web applications, scalable backend services, and pixel-perfect design systems. Specialized in Next.js, React, Node.js, and TypeScript.",
    location: "San Francisco, CA (Open to Remote)",
    email: "alex.vance.dev@gmail.com",
    status: "Available for new projects & opportunities",
    resumeUrl: "#resume",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600",
    social: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      email: "mailto:alex.vance.dev@gmail.com"
    }
  },

  stats: [
    { label: "Years of Experience", value: "6+" },
    { label: "Projects Completed", value: "35+" },
    { label: "Satisfied Clients", value: "20+" },
    { label: "Code Commits", value: "4.8k+" }
  ],

  services: [
    {
      id: "fullstack",
      title: "Full-Stack Web Development",
      description: "End-to-end web applications built with Next.js, React, Node.js, and modern databases. Scalable architecture, clean code, and fast performance.",
      icon: "Code2",
      features: ["Next.js & React 19", "RESTful & GraphQL APIs", "PostgreSQL / MongoDB Integration", "Authentication & Security"]
    },
    {
      id: "uiux",
      title: "UI/UX Design & Systems",
      description: "Creating intuitive visual designs, interactive prototypes, and scalable design systems that elevate user engagement and brand aesthetic.",
      icon: "Layout",
      features: ["Component Libraries", "Responsive Layouts", "Figma to Code", "Accessibility (a11y)"]
    },
    {
      id: "performance",
      title: "Performance & SEO Optimization",
      description: "Auditing and optimizing existing web apps for lightning-fast loading speeds, high Lighthouse scores, and search engine visibility.",
      icon: "Zap",
      features: ["Core Web Vitals Tuning", "Bundle Size Reduction", "SSR & Edge Caching", "SEO Best Practices"]
    },
    {
      id: "cloud",
      title: "Cloud & DevOps Solutions",
      description: "Setting up CI/CD pipelines, containerized deployments, and serverless infrastructure on Vercel, AWS, and Cloudflare.",
      icon: "Server",
      features: ["CI/CD Pipelines", "Docker & Kubernetes", "Vercel / AWS Deployments", "Monitoring & Logging"]
    }
  ],

  projectsCategoryFilter: ["All", "Full-Stack", "Frontend", "AI & Tools"],

  projects: [
    {
      id: 1,
      title: "PulseAnalytics - Real-time SaaS Dashboard",
      category: "Full-Stack",
      description: "An enterprise analytics dashboard featuring real-time data streaming, customizable metric widgets, automated reporting, and role-based team collaboration.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Recharts", "Prisma", "PostgreSQL"],
      liveUrl: "https://example.com/demo1",
      githubUrl: "https://github.com/example/pulse-analytics",
      featured: true,
      metrics: "99.9% Uptime | 50k+ Active Users"
    },
    {
      id: 2,
      title: "NovaAI - Workspace Assistant Platform",
      category: "AI & Tools",
      description: "AI-powered productivity app integrating LLM models for intelligent document search, automated workflow generation, and smart calendar scheduling.",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200",
      tags: ["Next.js", "OpenAI API", "Tailwind CSS", "Zustand", "Pinecone Vector DB"],
      liveUrl: "https://example.com/demo2",
      githubUrl: "https://github.com/example/nova-ai",
      featured: true,
      metrics: "10x Faster Task Completion"
    },
    {
      id: 3,
      title: "Verve Marketplace - E-Commerce Engine",
      category: "Full-Stack",
      description: "High-performance digital marketplace featuring instant search filtering, Stripe checkout, automated order fulfillment, and dark/light themes.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200",
      tags: ["React", "Node.js", "Stripe API", "Tailwind CSS", "Redis", "MongoDB"],
      liveUrl: "https://example.com/demo3",
      githubUrl: "https://github.com/example/verve-marketplace",
      featured: true,
      metrics: "<100ms Page Load Time"
    },
    {
      id: 4,
      title: "Aura Creative Studio Portfolio",
      category: "Frontend",
      description: "Award-winning agency website with 3D canvas visualizers, custom smooth scrolling, fluid typography, and interactive page transitions.",
      image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=1200",
      tags: ["Next.js", "Three.js", "Framer Motion", "Tailwind CSS"],
      liveUrl: "https://example.com/demo4",
      githubUrl: "https://github.com/example/aura-studio",
      featured: false,
      metrics: "Featured on Awwwards Site of the Day"
    },
    {
      id: 5,
      title: "DevForge - Developer CLI Toolkit",
      category: "AI & Tools",
      description: "Open-source CLI tool for scaffolding full-stack Next.js boilerplate templates with pre-configured authentication, Tailwind, and database ORMs.",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1200",
      tags: ["Node.js", "TypeScript", "Commander.js", "npm Package"],
      liveUrl: "https://example.com/demo5",
      githubUrl: "https://github.com/example/devforge",
      featured: false,
      metrics: "12k+ Total Downloads"
    },
    {
      id: 6,
      title: "Zenith Banking - Mobile Web App",
      category: "Frontend",
      description: "Fintech progressive web application offering secure account management, instant money transfers, interactive spending charts, and biometric auth.",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1200",
      tags: ["React", "TypeScript", "Tailwind CSS", "PWA", "Chart.js"],
      liveUrl: "https://example.com/demo6",
      githubUrl: "https://github.com/example/zenith-bank",
      featured: false,
      metrics: "Bank-Grade Encryption Ready"
    }
  ],

  skillCategories: [
    {
      name: "Frontend Development",
      skills: [
        { name: "React / Next.js", level: "Expert", percentage: 95 },
        { name: "TypeScript / JavaScript", level: "Expert", percentage: 92 },
        { name: "Tailwind CSS / CSS3", level: "Expert", percentage: 96 },
        { name: "State Management (Zustand/Redux)", level: "Advanced", percentage: 88 },
        { name: "HTML5 & Accessibility (a11y)", level: "Expert", percentage: 94 }
      ]
    },
    {
      name: "Backend & Databases",
      skills: [
        { name: "Node.js & Express", level: "Advanced", percentage: 88 },
        { name: "PostgreSQL & Prisma ORM", level: "Advanced", percentage: 85 },
        { name: "REST & GraphQL APIs", level: "Expert", percentage: 90 },
        { name: "MongoDB & Redis", level: "Intermediate", percentage: 80 },
        { name: "Serverless & Edge Functions", level: "Advanced", percentage: 86 }
      ]
    },
    {
      name: "Tools & Infrastructure",
      skills: [
        { name: "Git / GitHub & CI/CD", level: "Expert", percentage: 92 },
        { name: "Docker & Containerization", level: "Intermediate", percentage: 78 },
        { name: "Vercel / AWS / Cloudflare", level: "Advanced", percentage: 85 },
        { name: "Figma & UI Prototyping", level: "Advanced", percentage: 84 },
        { name: "Jest & Playwright Testing", level: "Intermediate", percentage: 80 }
      ]
    }
  ],

  experience: [
    {
      id: 1,
      role: "Lead Full-Stack Engineer",
      company: "Nexus Labs",
      period: "2023 - Present",
      location: "San Francisco, CA",
      description: "Leading the core product team in rebuilding the flagship SaaS platform using Next.js 14 App Router and microservices architecture.",
      achievements: [
        "Improved initial page load speeds by 65% by migrating to Server Components and dynamic edge caching.",
        "Architected reusable design system component library adopted across 4 engineering teams.",
        "Mentored 6 junior/mid-level frontend developers through code reviews and pair programming."
      ]
    },
    {
      id: 2,
      role: "Senior Frontend Engineer",
      company: "Veloce Interactive",
      period: "2021 - 2023",
      location: "Remote",
      description: "Spearheaded frontend development for enterprise client dashboards and high-conversion landing pages.",
      achievements: [
        "Built real-time data visualization module serving over 1M daily analytics events.",
        "Collaborated closely with product designers to establish fluid motion guidelines and dark-mode themes."
      ]
    },
    {
      id: 3,
      role: "Full-Stack Web Developer",
      company: "Apex Tech Solutions",
      period: "2019 - 2021",
      location: "Austin, TX",
      description: "Developed custom web applications, e-commerce stores, and REST APIs for high-growth startups.",
      achievements: [
        "Integrated Stripe payment gateway processing over $500k in annual transactions.",
        "Reduced bundle size by 40% through code splitting, tree shaking, and asset optimization."
      ]
    }
  ],

  testimonials: [
    {
      id: 1,
      quote: "Alex delivered our SaaS platform ahead of schedule with flawless code quality and attention to detail. Our user engagement shot up by 40% right after launch!",
      name: "Sarah Jenkins",
      role: "VP of Product",
      company: "Nexus Labs",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
    },
    {
      id: 2,
      quote: "One of the most talented engineers I've worked with. Alex bridges the gap between design and complex engineering seamlessly.",
      name: "Marcus Chen",
      role: "Design Director",
      company: "Veloce Interactive",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
    }
  ]
};
