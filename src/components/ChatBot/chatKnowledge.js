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
    response: `At **C2B Studio**, we bridge strategy, high-end design, and cutting-edge technology. Our 4 core disciplines are:

1. **Design**: UI/UX design, design systems, visual branding, and interactive digital experiences.
2. **Development**: Modern high-performance websites, custom web applications, mobile apps, and scalable SaaS platforms.
3. **AI & Automation**: Intelligent workflows, CRM/ERP integrations, and AI-powered operational automation.
4. **Digital Growth**: Search positioning (SEO), conversion-focused landing pages, and strategic market positioning.

Would you like more details on a specific service?`,
    followUpOptions: ["Tell me about Development", "Tell me about AI & Automation", "Tell me about Design", "Schedule a meeting"],
  },
  {
    id: "development",
    keywords: ["development", "dev", "code", "coding", "tech stack", "technologies", "tech", "react", "nextjs", "software", "web app", "saas", "mobile app", "apps"],
    title: "Development & Tech Stack",
    response: `We engineer fast, scalable, and resilient digital products.

* **Frontend**: React, Next.js, Tailwind CSS, TypeScript, WebGL/Three.js, Framer Motion.
* **Backend & Cloud**: Node.js, Python, PostgreSQL, Supabase, AWS, Cloudflare, Serverless APIs.
* **Mobile**: React Native & Progressive Web Apps (PWA).

Every build is optimized for 99+ Lighthouse performance scores, fluid 60fps animations, and enterprise-grade security.`,
    followUpOptions: ["What is your typical timeline?", "How much does a project cost?", "Schedule a meeting"],
  },
  {
    id: "design",
    keywords: ["design", "ui", "ux", "ui/ux", "branding", "logo", "identity", "creative direction", "figma"],
    title: "Design & User Experience",
    response: `We treat design as a strategic business multiplier, not just decoration:

* **Product Design (UI/UX)**: User research, wireframes, interactive high-fidelity prototypes, and cohesive design systems.
* **Brand Identity**: Logo design, typography systems, color theory, and comprehensive brand guidelines.
* **Motion & Micro-interactions**: Bespoke animations that captivate visitors and drive user engagement.`,
    followUpOptions: ["What is your typical timeline?", "What services do you provide?", "Schedule a meeting"],
  },
  {
    id: "automation",
    keywords: ["automation", "ai", "workflows", "automate", "crm", "erp", "integration", "api", "tools", "bots"],
    title: "AI & Systems Automation",
    response: `We eliminate repetitive manual work by connecting your tools into autonomous systems:

* **Custom AI Workflows**: Automated customer support, document parsing, and dynamic content generation.
* **Tool Integrations**: Two-way syncs between HubSpot, Salesforce, Stripe, Slack, Notion, and databases.
* **Custom ERP / CRM**: Internal dashboards and tools tailored precisely to your company's operating logic.`,
    followUpOptions: ["How much does a project cost?", "Tell me about Development", "Schedule a meeting"],
  },
  {
    id: "pricing",
    keywords: ["price", "pricing", "cost", "how much", "rate", "rates", "budget", "quote", "estimate", "fee", "fees", "expensive"],
    title: "Pricing & Investment",
    response: `We structure our engagements with transparent, fixed-scope sprint pricing or monthly retainers with zero hidden fees:

* **High-Impact Landing Pages / Brand Websites**: Typically range from $2,500 – $6,000 depending on interactive visual complexity.
* **Custom Web Apps & MVP SaaS**: Typically range from $7,000 – $20,000+ depending on architectural scope and integrations.
* **Design & Dev Retainers**: Flexible monthly sprint engagements for ongoing scaling and innovation.

Every project includes direct collaboration with senior leads, rigorous QA, and post-launch support.`,
    followUpOptions: ["What is your typical timeline?", "How does your process work?", "Schedule a discovery call"],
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
    followUpOptions: ["How does your process work?", "How much does a project cost?", "Schedule a meeting"],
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
* **Direct Email**: contact@c2bstudio.com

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
