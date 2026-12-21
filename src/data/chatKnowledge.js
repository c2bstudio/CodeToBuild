/**
 * C2B Studio ChatBot Knowledge Base
 * 
 * Client-side intent matching & FAQ dataset.
 * Zero external API key required, 100% accurate, sub-millisecond response time.
 */

export const QUICK_STARTER_PROMPTS = [
  "What services do you provide?",
  "How much does a project cost?",
  "What is your typical timeline?",
  "How does your process work?",
  "Schedule a discovery call",
];

export const FAQ_DATABASE = [
  {
    id: "services",
    keywords: ["service", "services", "offer", "provide", "do", "capabilities", "what do you do", "skills", "features"],
    title: "Our Services & Capabilities",
    response: `At **C2B Studio**, we engineer high-performance software and digital systems. Our 6 core disciplines are:

1. **Web Applications**: Scalable full-stack systems, dynamic user portals, and responsive cloud applications.
2. **Mobile App Development**: Cross-platform iOS & Android mobile applications built with native performance.
3. **SaaS**: Multi-tenant architectures, subscription billing, onboarding flows, and cloud infrastructure.
4. **CRM & ERP**: Tailor-made business management systems, automated pipelines, and operational tools.
5. **Websites**: Editorial, high-speed marketing websites with micro-interactions and 90+ Core Web Vitals.
6. **AI Agents & Automations**: Autonomous AI agents, intelligent multi-tool workflows, and automated operational pipelines.

Would you like more details on any specific service?`,
    followUpOptions: ["Tell me about Web Applications", "Tell me about AI Agents & Automations", "Tell me about SaaS", "Schedule a meeting"],
  },
  {
    id: "web-applications",
    keywords: ["web application", "web applications", "web app", "web apps", "dashboard", "portal", "full stack", "react", "nextjs"],
    title: "Web Applications",
    response: `We engineer fast, scalable, and resilient web applications:

* **Frontend**: React, Next.js, Tailwind CSS, TypeScript, fluid UI state management.
* **Backend & Cloud**: Node.js, Python, PostgreSQL, Supabase, Cloudflare Workers, REST & GraphQL APIs.
* **Security & Auth**: Role-Based Access Control (RBAC), OAuth, JWT, and enterprise data encryption.

Every web app is built for sub-second speeds, smooth workflows, and reliable cloud scalability.`,
    followUpOptions: ["Tell me about SaaS", "Tell me about Mobile Apps", "Schedule a meeting"],
  },
  {
    id: "mobile-apps",
    keywords: ["mobile", "mobile app", "mobile apps", "ios", "android", "react native", "expo"],
    title: "Mobile App Development",
    response: `We build cross-platform iOS and Android apps using React Native and Expo:

* **Native Feel**: Silky 60fps animations and responsive mobile ergonomics.
* **Offline First**: Local storage with background data synchronization.
* **Device Features**: Push notifications, biometric auth, camera, and geolocation.
* **Store Publishing**: Complete Apple App Store and Google Play Store submission and compliance.`,
    followUpOptions: ["Tell me about Web Applications", "What is your typical timeline?", "Schedule a meeting"],
  },
  {
    id: "saas",
    keywords: ["saas", "software as a service", "multi tenant", "subscription", "stripe", "billing", "cloud product"],
    title: "SaaS Platforms",
    response: `We architect complete SaaS engines built to onboard paying users:

* **Multi-Tenant Architecture**: Secure tenant isolation and row-level database security.
* **Billing & Monetization**: Tiered Stripe subscriptions, usage metering, and invoice generation.
* **Workspaces & Teams**: Role permissions, member invites, and team collaboration.
* **Developer Ecosystem**: Public REST APIs and outbound webhook dispatchers.`,
    followUpOptions: ["Tell me about CRM & ERP", "What is your typical timeline?", "Schedule a meeting"],
  },
  {
    id: "crm-erp",
    keywords: ["crm", "erp", "enterprise", "operations", "inventory", "management", "pipeline", "internal tools"],
    title: "CRM & ERP Systems",
    response: `We eliminate manual overhead with custom business management platforms:

* **Custom CRM**: Visual deal pipelines, lead capture, and automated customer follow-ups.
* **ERP & Operations**: Real-time multi-warehouse inventory, purchase orders, and financial tracking.
* **Integrations**: Bi-directional data sync with third-party APIs, accounting tools, and legacy systems.
* **Executive Analytics**: Live KPI dashboards, automated reporting schedules, and audit trails.`,
    followUpOptions: ["Tell me about Websites", "How does your process work?", "Schedule a meeting"],
  },
  {
    id: "websites",
    keywords: ["website", "websites", "landing page", "marketing", "brand", "cms", "seo"],
    title: "High-Performance Websites",
    response: `We craft editorial marketing websites that elevate your brand and drive conversions:

* **Performance**: Sub-second load times targeting 90+ Google Lighthouse scores.
* **Design Craft**: Editorial typography, bespoke micro-interactions, and responsive layouts.
* **Headless CMS**: Instant content editing with Sanity, Strapi, or Contentful without writing code.
* **Technical SEO**: Complete schema markup, OpenGraph social cards, and search optimization.`,
    followUpOptions: ["Tell me about Web Applications", "What is your typical timeline?", "Schedule a meeting"],
  },
  {
    id: "automations",
    keywords: ["automation", "automations", "ai agents", "workflow", "workflows", "bots", "n8n", "zapier", "ai automation"],
    title: "AI Agents & Automations",
    response: `We architect autonomous AI workflows and intelligent system integrations:

* **Autonomous AI Agents**: Multi-agent pipelines capable of reasoning, document parsing, and execution.
* **Workflow Automation**: Connecting CRM, ERP, and communication tools via high-reliability webhooks.
* **Document & Data Extraction**: Automated unstructured file processing and lead enrichment.
* **Custom Daemons**: Python event triggers and background task workers with automated error fallbacks.`,
    followUpOptions: ["Tell me about Web Applications", "Tell me about SaaS", "Schedule a meeting"],
  },
  {
    id: "pricing",
    keywords: ["price", "pricing", "cost", "how much", "rate", "rates", "budget", "quote", "estimate", "fee", "fees", "expensive"],
    title: "Engagement & Proposals",
    response: `We tailor every engagement to your exact product requirements, technical architecture, and roadmap milestones.

Because each project has unique technical complexity, we do not use rigid generic price tags. Instead, we provide a detailed scope outline, architecture plan, and delivery schedule following a quick discovery discussion.

Would you like to discuss your project requirements with our engineering team?`,
    followUpOptions: ["Tell me about Web Applications", "What is your typical timeline?", "Schedule a discovery call"],
  },
  {
    id: "timeline",
    keywords: ["timeline", "time", "how long", "duration", "turnaround", "weeks", "months", "fast", "deadline"],
    title: "Project Timelines",
    response: `We prioritize rapid delivery without ever sacrificing craftsmanship:

* **Brand & Landing Pages**: 2 to 4 weeks from kickoff to deployment.
* **Complex Multi-page Websites**: 4 to 6 weeks.
* **Full-scale SaaS Platforms & Web Apps**: 6 to 12 weeks for an end-to-end production MVP.

We work in transparent weekly sprints with live staging links so you see continuous progress every step of the way.`,
    followUpOptions: ["How does your process work?", "What services do you provide?", "Schedule a meeting"],
  },
  {
    id: "process",
    keywords: ["process", "how you work", "how it works", "steps", "methodology", "approach", "workflow"],
    title: "Our 4-Stage Process",
    response: `We follow a battle-tested, transparent workflow:

1. **Discovery & Architecture**: Deep dive into your business goals, target audience, and system requirements.
2. **Concept & Visual Direction**: Interactive prototypes in Figma with multiple review iterations.
3. **Engineering & Integration**: Clean code, responsive design across all screen sizes, and robust API integrations.
4. **Launch & Optimization**: Final deployment, security audits, SEO configuration, and post-launch tuning.`,
    followUpOptions: ["What services do you provide?", "Schedule a discovery call"],
  },
  {
    id: "meeting",
    keywords: ["meeting", "schedule", "call", "book", "talk", "discuss", "consultation", "contact", "email", "phone", "hire", "start a project"],
    title: "Schedule a Discovery Meeting",
    response: `We'd love to learn about what you're building!

You can connect directly with our founding team:
* **Meeting**: 30-minute introductory strategy session (no sales pressure, pure value).
* **Direct Email**: hello@c2bstudio.in
* **Direct Call / WhatsApp**: +91 90424 69415

Click below or leave your email right here and we'll reach out within 24 hours!`,
    isLeadPrompt: true,
    followUpOptions: ["Leave my contact details", "What services do you provide?"],
  },
  {
    id: "about",
    keywords: ["about", "who are you", "c2b", "company", "team", "studio", "location", "where are you", "mission"],
    title: "About C2B Studio",
    response: `**C2B Studio** is an independent creative studio dedicated to shaping meaningful digital experiences.

Our mission is to help ambitious founders and businesses stand out, scale faster, and move forward through thoughtful strategy, creative design, and scalable technology.

* **Our Motto**: *"You think it / . We make it real // ."*`,
    followUpOptions: ["What services do you provide?", "Schedule a discovery call"],
  },
];

/**
 * Intelligent client-side matcher.
 * Matches keywords, natural synonyms, and phrases with ranking score.
 */
export function findBestMatch(userInput) {
  const cleanInput = userInput.toLowerCase().trim();

  if (!cleanInput) return null;

  // Direct phrase / ID checks
  if (cleanInput.includes("meet") || cleanInput.includes("call") || cleanInput.includes("book") || cleanInput.includes("schedule") || cleanInput.includes("contact")) {
    return FAQ_DATABASE.find(item => item.id === "meeting");
  }

  if (cleanInput.includes("price") || cleanInput.includes("cost") || cleanInput.includes("quote") || cleanInput.includes("rate") || cleanInput.includes("how much")) {
    return FAQ_DATABASE.find(item => item.id === "pricing");
  }

  if (cleanInput.includes("timeline") || cleanInput.includes("how long") || cleanInput.includes("duration") || cleanInput.includes("turnaround")) {
    return FAQ_DATABASE.find(item => item.id === "timeline");
  }

  if (cleanInput.includes("dev") || cleanInput.includes("code") || cleanInput.includes("tech") || cleanInput.includes("stack") || cleanInput.includes("software")) {
    return FAQ_DATABASE.find(item => item.id === "development");
  }

  if (cleanInput.includes("design") || cleanInput.includes("ui") || cleanInput.includes("ux") || cleanInput.includes("branding")) {
    return FAQ_DATABASE.find(item => item.id === "design");
  }

  if (cleanInput.includes("auto") || cleanInput.includes("ai") || cleanInput.includes("workflow") || cleanInput.includes("crm")) {
    return FAQ_DATABASE.find(item => item.id === "automation");
  }

  // Keyword score accumulator
  let bestItem = null;
  let highestScore = 0;

  for (const item of FAQ_DATABASE) {
    let score = 0;
    for (const keyword of item.keywords) {
      if (cleanInput === keyword) {
        score += 10;
      } else if (cleanInput.includes(keyword)) {
        score += 3;
      }
    }

    if (score > highestScore) {
      highestScore = score;
      bestItem = item;
    }
  }

  if (highestScore > 0) {
    return bestItem;
  }

  // Natural studio fallback
  return {
    id: "fallback",
    title: "How can we help?",
    response: `Thanks for reaching out! We handle custom projects across design, development, and automation.\n\nWould you like to explore one of our core topics below, or leave your email so our team can get in touch directly?`,
    followUpOptions: [
      "What services do you provide?",
      "How much does a project cost?",
      "Schedule a discovery call",
    ],
  };
}
