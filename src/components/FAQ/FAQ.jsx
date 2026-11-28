import React, { useState } from 'react';

const FAQ_ITEMS = [
  {
    number: '01',
    question: 'What kind of projects does C2B Studio take on?',
    answer:
      'We work across websites, digital products, applications, custom software, automation, and digital experiences. Every project is different, and we approach each one based on the problem it needs to solve rather than a predefined solution.',
  },
  {
    number: '02',
    question: "I have an idea, but I'm not sure where to start. Can you help?",
    answer:
      "Absolutely. You don't need everything figured out before reaching us. We can help you explore the idea, understand what's possible, identify the right direction, and shape it into something worth building.",
  },
  {
    number: '03',
    question: 'How does a project get started?',
    answer:
      'It begins with a conversation. We understand your goals, challenges, requirements, and expectations before defining the scope, direction, timeline, and next steps. Once everything is aligned, we move into planning and execution.',
  },
  {
    number: '04',
    question: 'How is project pricing determined?',
    answer:
      "Every project is different. Pricing depends on its scope, complexity, requirements, technologies, and timeline. Once we understand what you need, we'll provide a clear estimate tailored to your project before work begins.",
  },
  {
    number: '05',
    question: 'How long does it take to complete a project?',
    answer:
      'Timelines depend on the size, complexity, and requirements of the project. We establish a realistic timeline before starting and keep you informed as the project progresses, from initial planning through delivery.',
  },
  {
    number: '06',
    question: 'Do you provide support after the project is launched?',
    answer:
      "Yes. Our relationship doesn't have to end at launch. Depending on your project's needs, we can assist with maintenance, improvements, troubleshooting, updates, and further development as your product or business evolves.",
  },
];

/**
 * FAQ Component ("A few things worth knowing.")
 * 
 * Editorial accordion positioned right before the Contact section:
 * - Left side: Sticky / pinned editorial heading and narrative
 * - Right side: Accordion list with numbered items (01–06)
 * - Single item open at a time with smooth plus-to-minus animation
 * - Thin hairline separators, zero card borders
 */
export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="relative w-full bg-transparent text-white py-16 sm:py-24 lg:py-28 px-6 sm:px-10 lg:px-16 select-none overflow-hidden"
    >
      <div className="w-full max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* =========================================================================
              LEFT COLUMN: Section Tag, Editorial Heading & Sub-Narrative
             ========================================================================= */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col items-start pr-0 lg:pr-6">
            
            {/* Tag */}
            <div className="mb-3 sm:mb-4 select-none">
              <span className="text-xs sm:text-[13px] font-mono font-bold tracking-[0.25em] uppercase text-coral">
                BEFORE WE BEGIN
              </span>
            </div>

            {/* Main Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-normal text-white/95 leading-[1.12] tracking-tight mb-4 sm:mb-5">
              A few things<br className="hidden sm:inline" />
              worth knowing.
            </h2>

            {/* Narrative Subtitle */}
            <p className="text-sm sm:text-base text-zinc-400 font-normal leading-relaxed max-w-md">
              A few answers to help you understand how we work, what we create, and where we can take your ideas.
            </p>
          </div>

          {/* =========================================================================
              RIGHT COLUMN: Accordion FAQ List (01–06)
             ========================================================================= */}
          <div className="lg:col-span-7 flex flex-col border-t border-white/10">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={item.number}
                  className="border-b border-white/10 transition-colors"
                >
                  {/* Question Button */}
                  <button
                    type="button"
                    onClick={() => toggleItem(index)}
                    aria-expanded={isOpen}
                    className="w-full py-5 sm:py-6 flex items-start justify-between gap-4 text-left group cursor-pointer transition-colors"
                  >
                    <div className="flex items-start gap-3 sm:gap-4 flex-1">
                      {/* Number: 01-06 */}
                      <span
                        className={`font-mono text-xs sm:text-sm pt-1 transition-colors duration-200 select-none ${
                          isOpen ? 'text-coral font-medium' : 'text-zinc-500 group-hover:text-zinc-300'
                        }`}
                      >
                        {item.number}.
                      </span>

                      {/* Question Text */}
                      <span
                        className={`text-base sm:text-lg lg:text-xl font-normal tracking-tight leading-snug transition-colors duration-200 ${
                          isOpen ? 'text-white' : 'text-white/85 group-hover:text-white'
                        }`}
                      >
                        {item.question}
                      </span>
                    </div>

                    {/* Plus / Minus Indicator */}
                    <span
                      className={`relative flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full border transition-all duration-300 flex-shrink-0 mt-0.5 ${
                        isOpen
                          ? 'border-coral/50 bg-coral/10 text-coral'
                          : 'border-white/10 text-zinc-400 group-hover:border-white/30 group-hover:text-white'
                      }`}
                    >
                      {/* Horizontal Bar */}
                      <span className="absolute w-3 sm:w-3.5 h-[1.5px] bg-current transition-transform duration-300" />
                      {/* Vertical Bar (Collapses when open) */}
                      <span
                        className={`absolute w-[1.5px] h-3 sm:h-3.5 bg-current transition-all duration-300 ${
                          isOpen ? 'scale-y-0 opacity-0' : 'scale-y-100 opacity-100'
                        }`}
                      />
                    </span>
                  </button>

                  {/* Accordion Answer Content (Smooth Pure-CSS Grid Transition) */}
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pt-1 pb-6 sm:pb-7 text-xs sm:text-sm lg:text-[15px] font-normal leading-relaxed text-zinc-400 max-w-2xl pl-7 sm:pl-9">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
