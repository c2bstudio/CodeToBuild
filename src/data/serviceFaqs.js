/**
 * Question-and-answer pairs for a /services/<id> page, built only from the catalogue data
 * (deliverables, tech stack, turnaround) plus the studio's standing policies already stated on the site.
 * Shared by the page UI, the JSON-LD (FAQPage) and the build-time prerender so all three always match.
 */
const list = (items) => items.join('; ');

export function getServiceFaqs(service) {
  const timelines = service.solutions
    .map((s) => `${s.name}: ${String(s.turnaround).replace(/\s+/g, ' ')}`)
    .join('; ');
  return [
    {
      question: `What is included in ${service.heading}?`,
      answer: `${service.headline} Deliverables include ${list(service.deliverables)}.`,
    },
    {
      question: `How long does ${service.heading} take?`,
      answer: `Typical turnaround by engagement: ${timelines}. A fixed timeline is agreed with you before work begins.`,
    },
    {
      question: `Which technologies does C2B Studio use for ${service.heading}?`,
      answer: `We commonly build with ${service.techStack.join(', ')}, and choose the stack that fits your project.`,
    },
    {
      question: 'How is the project priced?',
      answer:
        'Pricing depends on scope, complexity, integrations, technologies and timeline. After a discovery conversation we provide a clear estimate before work begins.',
    },
    {
      question: 'Who owns the source code?',
      answer: 'You do. C2B Studio transfers 100% of the source code and intellectual property to the client on delivery.',
    },
  ];
}
