
const outcomes = [
  {
    value: "27×",
    label: "Increase in locked redemption backlog over three weeks",
  },
  {
    value: "7",
    label: "Live brands covered by operational updates",
  },
  {
    value: "12",
    label: "New assets supported through the updates",
  },
];

const process = [
  {
    number: "01",
    title: "Monitor the issue",
    description:
      "Identify an unusual increase in locked voucher redemptions and investigate the review process.",
  },
  {
    number: "02",
    title: "Trace the data",
    description:
      "Investigate earnings attribution and identify a data warehouse issue involving Gmail credits.",
  },
  {
    number: "03",
    title: "Define review logic",
    description:
      "Develop a risk-based approval approach using scan-to-earnings consistency as a review signal.",
  },
  {
    number: "04",
    title: "Improve reviewer context",
    description:
      "Extend the internal browser tooling to surface relevant user earnings information.",
  },
  {
    number: "05",
    title: "Document product gaps",
    description:
      "Translate operational workarounds into requirements and identify opportunities for native product fixes.",
  },
];

const shipped = [
  "Extended the internal Chrome extension to surface live user earnings through admin APIs.",
  "Added automatic refresh handling for 15-minute session tokens.",
  "Documented undocumented admin REST API behaviour and operational workflows.",
  "Supported zero-regression updates across seven live brands, including twelve new assets.",
];

const proposed = [
  "Native fixes for perceptual-hash duplicate checks.",
  "Queue claim-locking improvements to reduce reviewer workflow conflicts.",
];

function Arrow() {
  return (
    <div className="flex h-9 items-center justify-center">
      <span className="text-xl text-[#A9A49A]">↓</span>
    </div>
  );
}

function ProcessCard({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="w-full rounded-xl border border-[#191919]/15 bg-white/60 p-5">
      <p className="text-xs font-semibold tracking-widest text-[#D94B36]">
        {number}
      </p>
      <h3 className="mt-3 font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-[#66645F]">{description}</p>
    </div>
  );
}

export default function VoucherOperations() {
  return (
    <main className="min-h-screen bg-[#F4F1E9] text-[#191919]">
      {/* NAVIGATION */}
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-7">
        <a href="/" className="text-sm font-semibold tracking-tight">
          AG<span className="text-[#D94B36]">.</span>
        </a>
        <a
          href="/"
          className="text-sm text-[#66645F] transition hover:text-[#D94B36]"
        >
          ← Back to portfolio
        </a>
      </nav>

      {/* HERO */}
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-16 md:pt-24">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.22em] text-[#D94B36]">
          Case study 02 / Product operations · Internal tooling
        </p>

        <h1 className="max-w-4xl font-serif text-5xl leading-[1.08] tracking-tight md:text-7xl">
          Improving Voucher Operations and Reviewer Experience
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-8 text-[#66645F]">
          Diagnosing a voucher operations problem, introducing risk-based
          review logic and improving the internal tools used by reviewers.
        </p>

        <div className="mt-14 grid gap-8 border-y border-[#191919]/15 py-7 sm:grid-cols-3">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#77736B]">
              Role
            </p>
            <p className="mt-2 font-medium">Product Operations Intern</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-[#77736B]">
              Organisation
            </p>
            <p className="mt-2 font-medium">Nudge</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-[#77736B]">
              Focus
            </p>
            <p className="mt-2 font-medium">
              Problem diagnosis · Risk logic · Internal tools
            </p>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="bg-[#DCE3D5] px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D94B36]">
              01 / The problem
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
              When the numbers stop making sense, the workflow suffers.
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-[#454841]">
            <p>
              Voucher redemptions began accumulating in a locked state,
              creating a growing operational backlog. Reviewers needed
              reliable earnings information to assess whether a redemption
              should move forward.
            </p>
            <p>
              During investigation, I identified a data warehouse issue that
              incorrectly attributed Gmail credits as scan earnings. This
              distorted the information used in the review process.
            </p>
            <p className="font-medium text-[#191919]">
              The underlying challenge was not just a growing queue. It was
              the reliability of the data informing operational decisions.
            </p>
          </div>
        </div>
      </section>

      {/* IMPACT */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D94B36]">
          The operational context
        </p>
        <h2 className="mt-5 max-w-2xl font-serif text-4xl leading-tight md:text-5xl">
          A growing backlog exposed weaknesses in the review process.
        </h2>

        <div className="mt-12 grid gap-8 border-y border-[#191919]/15 py-10 sm:grid-cols-3">
          {outcomes.map((item) => (
            <div key={item.label}>
              <p className="font-serif text-5xl text-[#D94B36] md:text-6xl">
                {item.value}
              </p>
              <p className="mt-4 max-w-52 text-sm leading-6 text-[#66645F]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-xs leading-6 text-[#77736B]">
          The backlog increase describes the operational situation, not a
          measured improvement delivered by the work.
        </p>
      </section>

      {/* INVESTIGATION */}
      <section className="bg-[#191919] px-6 py-20 text-[#F4F1E9]">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E78A76]">
              02 / Root-cause investigation
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
              I looked beyond the queue.
            </h2>
          </div>

          <div className="space-y-6 text-base leading-8 text-white/70">
            <p>
              Rather than treating every locked redemption as an isolated
              review task, I investigated how the underlying earnings data was
              being attributed.
            </p>
            <div className="border-l-2 border-[#E78A76] py-2 pl-5">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#E78A76]">
                Root cause identified
              </p>
              <p className="mt-2 text-lg text-white">
                Gmail credits were being misattributed as scan earnings in the
                data warehouse.
              </p>
            </div>
            <p>
              This mattered because reviewers were making decisions using
              information that did not accurately represent the underlying
              activity. Fixing the review experience therefore required
              addressing both the decision logic and the quality of the
              information available to reviewers.
            </p>
          </div>
        </div>
      </section>

      {/* PROCESS FLOW */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D94B36]">
          03 / My approach
        </p>
        <h2 className="mt-5 max-w-3xl font-serif text-4xl leading-tight md:text-5xl">
          From diagnosing the issue to improving the workflow.
        </h2>
        <p className="mt-5 max-w-2xl leading-8 text-[#66645F]">
          I approached the problem across five connected stages, from
          investigation and decision logic to reviewer tooling and product
          requirements.
        </p>

        <div className="mx-auto mt-14 flex max-w-2xl flex-col items-center">
          {process.map((step, index) => (
            <div key={step.number} className="flex w-full flex-col items-center">
              <ProcessCard
                number={step.number}
                title={step.title}
                description={step.description}
              />
              {index !== process.length - 1 && <Arrow />}
            </div>
          ))}
        </div>
      </section>

      {/* RISK LOGIC */}
      <section className="bg-[#F0DDD5] px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A83D2D]">
              04 / Decision logic
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
              Not every redemption needs the same level of scrutiny.
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-[#51423E]">
            <p>
              I designed a risk-based voucher review approach that considered
              the relationship between scan activity and total earnings.
            </p>
            <p>
              The intent was to distinguish cases that appeared consistent
              from those that needed closer examination, rather than applying
              an identical review process to every redemption.
            </p>
            <p className="font-medium text-[#191919]">
              Product principle: use data to prioritise attention, but do not
              confuse a risk signal with proof of misuse.
            </p>
          </div>
        </div>
      </section>

      {/* INTERNAL TOOLING */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D94B36]">
          05 / Reviewer experience
        </p>

        <div className="mt-5 grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-4xl leading-tight md:text-5xl">
              Better decisions start with better context.
            </h2>
          </div>

          <div className="space-y-5 leading-8 text-[#66645F]">
            <p>
              Reviewers needed earnings information without repeatedly relying
              on manual workarounds. I extended the internal Chrome extension
              to bring relevant user earnings information into the review
              workflow through admin APIs.
            </p>
            <p>
              I also implemented automatic handling of 15-minute session
              tokens, reducing the need for manual DevTools workarounds during
              the review process.
            </p>
            <p className="font-medium text-[#191919]">
              The focus was to reduce friction in the review loop and make
              relevant information easier to access.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[#191919]/15 bg-white/50 p-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#D94B36]">
              Improvement 01
            </p>
            <h3 className="mt-4 text-xl font-semibold">
              Live earnings context
            </h3>
            <p className="mt-3 text-sm leading-7 text-[#66645F]">
              Relevant user earnings information surfaced through admin APIs
              within the reviewer tooling.
            </p>
          </div>

          <div className="rounded-xl border border-[#191919]/15 bg-white/50 p-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#D94B36]">
              Improvement 02
            </p>
            <h3 className="mt-4 text-xl font-semibold">
              Session handling
            </h3>
            <p className="mt-3 text-sm leading-7 text-[#66645F]">
              Automatic refresh handling for 15-minute session tokens,
              reducing manual intervention.
            </p>
          </div>
        </div>
      </section>

      {/* DELIVERY SCOPE */}
      <section className="bg-[#DCE3D5] px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D94B36]">
            06 / Delivery and scope
          </p>
          <h2 className="mt-5 max-w-3xl font-serif text-4xl leading-tight md:text-5xl">
            Distinguishing shipped improvements from proposed fixes.
          </h2>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="rounded-xl border border-[#191919]/15 bg-white/50 p-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#53634B]">
                Implemented
              </p>
              <h3 className="mt-4 text-2xl font-serif">What shipped</h3>
              <ul className="mt-6 space-y-4">
                {shipped.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-7">
                    <span className="font-semibold text-[#53634B]">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#191919]/15 bg-white/50 p-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#A83D2D]">
                Scoped / proposed
              </p>
              <h3 className="mt-4 text-2xl font-serif">What came next</h3>
              <ul className="mt-6 space-y-4">
                {proposed.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-7">
                    <span className="font-semibold text-[#A83D2D]">→</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-7 border-t border-[#191919]/15 pt-5 text-xs leading-6 text-[#66645F]">
                These were identified as product improvements, not represented
                as completed releases.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LEARNINGS */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D94B36]">
          07 / What I learned
        </p>

        <h2 className="mt-6 max-w-4xl font-serif text-4xl leading-tight md:text-6xl">
          Sometimes the biggest product problem is not the interface. It is
          the information and logic behind the decision.
        </h2>

        <p className="mt-8 max-w-2xl text-base leading-8 text-[#66645F]">
          This experience strengthened my understanding of root-cause
          analysis, operational decision systems and the importance of
          translating recurring workarounds into clear product requirements.
        </p>
      </section>

      {/* FOOTER */}
      <footer className="mx-auto flex max-w-6xl flex-col gap-6 border-t border-[#191919]/15 px-6 py-12 sm:flex-row sm:items-center sm:justify-between">
        <a href="/" className="text-sm text-[#66645F] hover:text-[#D94B36]">
          ← Return to all projects
        </a>
        <a
          href="/work/saas-workflows"
          className="text-sm font-semibold hover:text-[#D94B36]"
        >
          Next case study: Enterprise SaaS Workflows →
        </a>
      </footer>
    </main>
  );
}
