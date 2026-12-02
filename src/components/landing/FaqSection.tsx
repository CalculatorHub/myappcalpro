const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'Is CalHub FinCalc Pro free to use?',
    answer:
      'Yes. Every calculator, the step by step breakdown and the CSV or PDF exports are free. You can use the calculators without creating an account.',
  },
  {
    question: 'Are the tax estimates official tax filings?',
    answer:
      'No. The income tax results are educational estimates for FY 2024-25, 2025-26 and 2026-27. Use them for planning and CA exam practice, then confirm the final figures with the Income Tax Department rules before filing.',
  },
  {
    question: 'Does the site work offline?',
    answer:
      'Yes. CalHub is an installable web app. After the first visit the calculators load from the local cache, so you can keep computing without a network connection.',
  },
  {
    question: 'Where is my saved data stored?',
    answer:
      'Favorites, theme and calculation history stay in your browser storage. If you sign in to the wealth vault, the records you save are stored in the app database on the server so they follow you across devices.',
  },
  {
    question: 'Can I export my results?',
    answer:
      'Yes. Amortization schedules, interest tables and reports can be downloaded as CSV or printed to PDF from the calculator workspace.',
  },
  {
    question: 'Which tax years are supported?',
    answer:
      'The estimator covers FY 2024-25, FY 2025-26 and FY 2026-27 under both the new and old regimes, including the Section 87A rebate and marginal relief.',
  },
];

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-24 border-t border-[#6366F1]/20"
    >
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <div className="mb-8 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#38BDF8]">
            Common questions
          </p>
          <h2 id="faq-heading" className="heading-2 mt-2 text-[#F8FAFC]">
            Answers before you calculate
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#94A3B8]">
            What the calculators cover, how your data is handled and what the numbers can be
            used for.
          </p>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item) => (
            <details
              key={item.question}
              className="aurora-subcard group px-4 py-3 sm:px-5 sm:py-4"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg text-left text-sm font-semibold text-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#06B6D4] [&::-webkit-details-marker]:hidden">
                {item.question}
                <span
                  aria-hidden="true"
                  className="shrink-0 text-lg leading-none text-[#38BDF8] transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
