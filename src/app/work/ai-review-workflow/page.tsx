
const metrics = [
  {
    value: "8,000+",
    label: "Receipts processed",
    note: "Across the AI-assisted review workflow",
  },
  {
    value: "200",
    label: "Receipts per 15 minutes",
    note: "Peak processing throughput reported",
  },
  {
    value: "0",
    label: "Database reconciliation errors",
    note: "Reported during the processing exercise",
  },
  {
    value: "17",
    label: "Fraud taxonomy categories",
    note: "Structured classification framework",
  },
];

const workflow = [
  {
    number: "01",
    title: "Receipt intake",
    description:
      "Receipt images enter the review pipeline and are prepared for downstream extraction and validation.",
    type: "INPUT",
  },
  {
    number: "02",
    title: "Document and image checks",
    description:
      "The workflow checks image usability, document type, duplicate signals, receipt dates and other contextual indicators.",
    type: "VALIDATION",
  },
  {
    number: "03",
    title: "OCR and information extraction",
    description:
      "The receipt-reading system extracts relevant fields such as merchant, date and transaction amount. Extraction failures are identified for further review.",
    type: "AI / OCR",
  },
  {
    number: "04",
    title: "Parallel LLM review",
    description:
      "Parallel LLM agents support structured receipt assessment against the defined review criteria and fraud taxonomy.",
    type: "AI REVIEW",
  },
  {
    number: "05",
    title: "SQL validation",
    description:
      "Extracted information and workflow data are checked against structured validation rules before a decision is made.",
    type: "DATA VALIDATION",
  },
  {
    number: "06",
    title: "Risk assessment",
    description:
      "Evidence is evaluated to distinguish cases suitable for processing from uncertain or higher-risk cases requiring intervention.",
    type: "DECISION",
  },
  {
    number: "07",
    title: "Human review and sign-off",
    description:
      "High-risk, ambiguous or exceptional cases are routed for human assessment. A dry-run sign-off step helps prevent false rejections.",
    type: "HUMAN IN THE LOOP",
  },
  {
    number: "08",
    title: "Processing and reconciliation",
    description:
      "Eligible cases proceed through the operational workflow, with database reconciliation checks used to verify consistency.",
    type: "OUTPUT",
  },
];

const failureModes = [
  {
    area: "Amount extraction",
    observed: "The system could fail to identify the payable amount or confuse the total with another monetary value on the receipt.",
    implication:
      "An extracted amount should not be treated as reliable without additional checks.",
    response:
      "Flag missing or inconsistent amounts for further validation rather than forcing an automated decision.",
  },
  {
    area: "Merchant extraction",
    observed: "Some receipts produced an unclear or missing merchant value.",
    implication:
      "The receipt may be genuine, but the available evidence is insufficient for confident processing.",
    response:
      "Treat merchant extraction failures as exceptions requiring review.",
  },
  {
    area: "Multiple receipts in one image",
    observed: "A single image could contain more than one receipt.",
    implication:
      "The system may interpret the document incorrectly or extract information from the wrong receipt.",
    response:
      "Identify multi-receipt images as a separate validation condition.",
  },
  {
    area: "Mathematical consistency",
    observed: "Extracted amounts could be inconsistent with the arithmetic visible on the receipt.",
    implication:
      "A plausible-looking extracted amount does not necessarily represent the correct transaction total.",
    response:
      "Use mathematical consistency as an independent validation check.",
  },
  {
    area: "Duplicate detection",
    observed: "Image-similarity signals could create questionable duplicate decisions, particularly when a previous upload had already failed.",
    implication:
      "A legitimate retake could be mistaken for a duplicate submission.",
    response:
      "Do not treat image similarity alone as conclusive proof of a duplicate.",
  },
  {
    area: "Image quality and document validity",
    observed: "Blurry, cropped, unclear, edited or invalid document images could prevent reliable assessment.",
    implication:
      "Downstream extraction and review become less dependable when the source image is inadequate.",
    response:
      "Separate document-quality failures from fraud conclusions.",
  },
  {
    area: "Date and context",
    observed: "Old or future receipt dates and other contextual inconsistencies required additional scrutiny.",
    implication:
      "Field extraction alone cannot establish whether a receipt is valid in its operational context.",
    response:
      "Evaluate contextual signals alongside extracted receipt information.",
  },
];

const decisionRules = [
  {
    category: "Clear and consistent evidence",
    signals:
      "Required receipt information is available and validation checks do not identify unresolved issues.",
    treatment: "Eligible for the defined processing path",
    tone: "green",
  },
  {
    category: "Incomplete or uncertain evidence",
    signals:
      "Missing amounts, unclear merchant information, image-quality problems or conflicting extraction results.",
    treatment: "Exception handling or human review",
    tone: "amber",
  },
  {
    category: "High-risk or suspicious cases",
    signals:
      "High-value bills, suspected fraud indicators or material inconsistencies.",
    treatment: "Escalate to human review",
    tone: "red",
  },
];

const contributions = [
  {
    number: "01",
    title: "AI workflow operations",
    details: [
      "Worked with a receipt-review pipeline using parallel LLM agents.",
      "Applied structured review criteria supported by a 17-category fraud taxonomy.",
      "Coordinated AI-assisted review with SQL-based validation and operational checks.",
    ],
  },
  {
    number: "02",
    title: "AI quality investigation",
    details: [
      "Investigated OCR extraction failures involving amounts, merchants and multi-receipt images.",
      "Examined image-similarity and duplicate-detection behaviour.",
      "Identified scenarios where legitimate receipt retakes could be confused with duplicates.",
    ],
  },
  {
    number: "03",
    title: "Decision and risk design",
    details: [
      "Defined escalation boundaries for high-value bills, OCR amount mismatches and suspected fraud cases.",
      "Helped distinguish uncertain evidence from cases suitable for processing.",
      "Introduced a dry-run sign-off flow to reduce the risk of false rejections.",
    ],
  },
  {
    number: "04",
    title: "Internal product tooling",
    details: [
      "Extended a Chrome extension to surface live user earnings using admin APIs.",
      "Implemented automatic refresh handling for short-lived session tokens.",
      "Documented operational workarounds and undocumented admin API behaviour as product requirements.",
    ],
  },
];

const futureImprovements = [
  {
    title: "Measure extraction quality by field",
    description:
      "Track merchant, date and amount extraction separately instead of relying on a single overall OCR score.",
  },
  {
    title: "Improve duplicate decision confidence",
    description:
      "Combine image similarity with submission history and processing outcomes so legitimate retakes are not automatically treated as duplicates.",
  },
  {
    title: "Build an exception analytics dashboard",
    description:
      "Track failure categories, human-review volume, repeat submissions and unresolved cases to identify recurring operational bottlenecks.",
  },
  {
    title: "Introduce decision traceability",
    description:
      "Store the validation signals and reasons behind each routing decision so reviewers can understand why a case was escalated.",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-8 max-w-3xl">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#D94B36]">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold tracking-tight text-[#191919] md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-7 text-[#68665F]">
          {description}
        </p>
      )}
    </div>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex rounded-full border border-[#D9D4C9] px-3 py-1 text-xs font-medium text-[#55534D]">
      {children}
    </span>
  );
}

export default function AIReviewWorkflowPage() {
  return (
    <main className="min-h-screen bg-[#F4F1E9] text-[#191919]">
      <div className="mx-auto max-w-6xl px-5 pb-24 pt-8 md:px-10">
        <nav className="mb-16 flex items-center justify-between">
          <a
            href="/"
            className="text-sm font-semibold tracking-tight hover:text-[#D94B36]"
          >
            ← Alekhya Ghosh
          </a>
          <span className="text-xs uppercase tracking-[0.16em] text-[#77736B]">
            Product case study / 01
          </span>
        </nav>

        {/* HERO */}
        <section className="border-b border-[#D9D4C9] pb-16">
          <div className="mb-6 flex flex-wrap gap-2">
            <Tag>AI Product Operations</Tag>
            <Tag>Human-in-the-Loop</Tag>
            <Tag>Workflow Design</Tag>
            <Tag>Quality Investigation</Tag>
          </div>

          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-[#D94B36]">
            Nudge · Product Operations Internship
          </p>

          <h1 className="max-w-5xl text-4xl font-semibold leading-[1.08] tracking-tight md:text-6xl">
            Making AI-assisted receipt review more reliable through
            validation, risk controls and human oversight.
          </h1>

          <p className="mt-7 max-w-3xl text-lg leading-8 text-[#68665F]">
            An operational product case study on working with an AI-assisted
            receipt-review pipeline, investigating extraction and duplicate
            detection failures, defining escalation boundaries and improving
            the tools used by operations teams.
          </p>

          <div className="mt-10 grid gap-6 border-t border-[#D9D4C9] pt-6 sm:grid-cols-3">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#88847B]">
                Role
              </p>
              <p className="mt-2 font-semibold">Product Operations Intern</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-[#88847B]">
                Focus
              </p>
              <p className="mt-2 font-semibold">
                AI workflow reliability
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-[#88847B]">
                Core areas
              </p>
              <p className="mt-2 font-semibold">
                LLMs · OCR · SQL · HITL
              </p>
            </div>
          </div>
        </section>

        {/* METRICS */}
        <section className="py-16">
          <SectionHeading
            eyebrow="01 / Operational scale"
            title="The workflow in numbers"
            description="The following figures describe the operational work documented in my internship experience. They are not model-accuracy or fraud-detection performance metrics."
          />

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#D9D4C9] bg-[#D9D4C9] sm:grid-cols-2 lg:grid-cols-4">
            {metrics.map((metric) => (
              <div key={metric.label} className="bg-[#F8F6F0] p-6">
                <p className="text-4xl font-semibold tracking-tight text-[#D94B36] md:text-5xl">
                  {metric.value}
                </p>
                <p className="mt-4 font-semibold">{metric.label}</p>
                <p className="mt-2 text-sm leading-6 text-[#77736B]">
                  {metric.note}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* PROBLEM */}
        <section className="border-t border-[#D9D4C9] py-16">
          <SectionHeading
            eyebrow="02 / Problem context"
            title="The challenge wasn't simply reading a receipt."
            description="A receipt-review workflow has to establish whether the submitted document is usable, whether extracted information is consistent, whether there are suspicious signals and whether the available evidence is strong enough to support a decision."
          />

          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl bg-[#E9E5DA] p-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#D94B36]">
                The operational challenge
              </p>
              <h3 className="mt-4 text-2xl font-semibold">
                Multiple checks. Multiple ways to fail.
              </h3>
              <p className="mt-4 leading-7 text-[#68665F]">
                Receipt images can be unclear, contain multiple documents,
                have missing information or produce inconsistent OCR results.
                Duplicate-detection signals can also be misleading. A single
                automated result cannot safely represent every possible
                situation.
              </p>
            </div>

            <div className="rounded-2xl border border-[#D9D4C9] p-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#D94B36]">
                The product question
              </p>
              <h3 className="mt-4 text-2xl font-semibold">
                When should AI decide, and when should a person intervene?
              </h3>
              <p className="mt-4 leading-7 text-[#68665F]">
                The central challenge was to create a review process that
                could handle operational volume without treating uncertain
                extraction, questionable duplicate signals or suspected
                fraud as automatically conclusive.
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-xl border-l-4 border-[#D94B36] bg-[#EAE5D9] p-6">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#D94B36]">
              Product principle
            </p>
            <p className="mt-3 text-xl font-medium leading-8">
              Automate the checks that have sufficient evidence. Escalate
              the decisions that do not.
            </p>
          </div>
        </section>

        {/* WORKFLOW */}
        <section className="border-t border-[#D9D4C9] py-16">
          <SectionHeading
            eyebrow="03 / System walkthrough"
            title="How the review workflow fits together"
            description="This is a conceptual representation of the workflow I worked with. It describes the major processing and decision stages, not a verified low-level production architecture or a claim that I built the underlying AI models."
          />

          <div className="space-y-3">
            {workflow.map((step, index) => (
              <div key={step.number}>
                <div className="grid gap-4 rounded-xl border border-[#D9D4C9] bg-[#F8F6F0] p-5 md:grid-cols-[70px_1fr_170px] md:items-center">
                  <div className="text-2xl font-semibold text-[#D94B36]">
                    {step.number}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{step.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#68665F]">
                      {step.description}
                    </p>
                  </div>
                  <div className="md:text-right">
                    <span className="inline-flex rounded-full bg-[#E9E5DA] px-3 py-2 text-[10px] font-semibold tracking-[0.12em] text-[#68665F]">
                      {step.type}
                    </span>
                  </div>
                </div>
                {index !== workflow.length - 1 && (
                  <div className="flex h-7 items-center pl-8">
                    <div className="h-full border-l border-dashed border-[#B7B3A9]" />
                  </div>
                )}
              </div>
            ))}
          </div>

          <p className="mt-5 text-xs leading-6 text-[#88847B]">
            Note: The diagram communicates the workflow stages at a product
            level. It should not be interpreted as a precise depiction of
            service boundaries, model orchestration infrastructure or
            production deployment topology.
          </p>
        </section>

        {/* AI / ML INVESTIGATION */}
        <section className="border-t border-[#D9D4C9] py-16">
          <SectionHeading
            eyebrow="04 / AI and ML investigation"
            title="Investigating where automated review could go wrong"
            description="My work focused on operational evaluation of the AI-assisted workflow: identifying failure patterns, understanding their consequences and helping define safer handling rules. I did not train or develop the underlying OCR, LLM or image-similarity models."
          />

          <div className="mb-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-xl bg-[#E9E5DA] p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#D94B36]">
                Layer 01
              </p>
              <h3 className="mt-3 text-xl font-semibold">
                OCR extraction
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#68665F]">
                Examining whether key receipt fields were extracted and
                whether the extracted values were usable.
              </p>
            </div>
            <div className="rounded-xl bg-[#E9E5DA] p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#D94B36]">
                Layer 02
              </p>
              <h3 className="mt-3 text-xl font-semibold">
                Image and duplicate signals
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#68665F]">
                Investigating image quality, similarity behaviour and
                potentially incorrect duplicate decisions.
              </p>
            </div>
            <div className="rounded-xl bg-[#E9E5DA] p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#D94B36]">
                Layer 03
              </p>
              <h3 className="mt-3 text-xl font-semibold">
                Decision validation
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#68665F]">
                Reviewing the relationship between AI outputs, structured
                checks, risk indicators and human escalation.
              </p>
            </div>
          </div>

          <h3 className="mb-5 text-2xl font-semibold">
            Failure-mode analysis
          </h3>

          <div className="overflow-hidden rounded-xl border border-[#D9D4C9]">
            <div className="hidden grid-cols-[0.8fr_1.4fr_1.2fr_1.4fr] gap-4 bg-[#E9E5DA] px-5 py-4 text-xs font-semibold uppercase tracking-wider text-[#68665F] md:grid">
              <div>Area</div>
              <div>Observed behaviour</div>
              <div>Product implication</div>
              <div>Handling approach</div>
            </div>
            {failureModes.map((item, index) => (
              <div
                key={item.area}
                className={`grid gap-3 p-5 md:grid-cols-[0.8fr_1.4fr_1.2fr_1.4fr] md:gap-4 ${
                  index !== failureModes.length - 1
                    ? "border-b border-[#D9D4C9]"
                    : ""
                }`}
              >
                <div className="font-semibold">{item.area}</div>
                <div>
                  <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-[#D94B36] md:hidden">
                    Observed behaviour
                  </p>
                  <p className="text-sm leading-6 text-[#68665F]">
                    {item.observed}
                  </p>
                </div>
                <div>
                  <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-[#D94B36] md:hidden">
                    Product implication
                  </p>
                  <p className="text-sm leading-6 text-[#68665F]">
                    {item.implication}
                  </p>
                </div>
                <div>
                  <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-[#D94B36] md:hidden">
                    Handling approach
                  </p>
                  <p className="text-sm leading-6 text-[#68665F]">
                    {item.response}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-[#D9D4C9] p-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#D94B36]">
              Important distinction
            </p>
            <p className="mt-3 leading-7 text-[#68665F]">
              These are qualitative failure patterns observed during
              operational investigation. The available records do not
              establish per-category error rates, OCR accuracy, image
              similarity precision, model recall or a statistically
              validated reduction in false positives.
            </p>
          </div>
        </section>

        {/* DECISION FRAMEWORK */}
        <section className="border-t border-[#D9D4C9] py-16">
          <SectionHeading
            eyebrow="05 / Product decision design"
            title="A decision system needs more than a confidence score"
            description="A major product consideration was how to handle uncertain evidence. The workflow needed to distinguish between cases that could proceed, cases that needed additional review and cases that should not be decided automatically."
          />

          <div className="overflow-hidden rounded-xl border border-[#D9D4C9]">
            <div className="hidden grid-cols-[0.8fr_1.5fr_1fr] gap-4 bg-[#E9E5DA] px-5 py-4 text-xs font-semibold uppercase tracking-wider text-[#68665F] md:grid">
              <div>Case type</div>
              <div>Evidence</div>
              <div>Handling</div>
            </div>
            {decisionRules.map((rule) => (
              <div
                key={rule.category}
                className="grid gap-4 border-b border-[#D9D4C9] p-5 last:border-0 md:grid-cols-[0.8fr_1.5fr_1fr]"
              >
                <div className="font-semibold">{rule.category}</div>
                <div>
                  <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-[#D94B36] md:hidden">
                    Evidence
                  </p>
                  <p className="text-sm leading-6 text-[#68665F]">
                    {rule.signals}
                  </p>
                </div>
                <div>
                  <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-[#D94B36] md:hidden">
                    Handling
                  </p>
                  <p className="text-sm font-medium leading-6">
                    {rule.treatment}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl bg-[#E9E5DA] p-6">
              <h3 className="text-xl font-semibold">
                Why human-in-the-loop mattered
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#68665F]">
                A questionable OCR result or similarity match should not
                automatically become a rejection. Human review creates a
                controlled path for cases where evidence is incomplete,
                inconsistent or potentially misleading.
              </p>
            </div>
            <div className="rounded-xl bg-[#E9E5DA] p-6">
              <h3 className="text-xl font-semibold">
                Why dry-run sign-off mattered
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#68665F]">
                The dry-run sign-off flow added a review checkpoint before
                decisions could create false rejections. It supported
                operational control rather than assuming that every
                automated recommendation was correct.
              </p>
            </div>
          </div>
        </section>

        {/* CONTRIBUTIONS */}
        <section className="border-t border-[#D9D4C9] py-16">
          <SectionHeading
            eyebrow="06 / My contribution"
            title="Where I contributed to the product"
            description="My role sat between AI workflow operations, system investigation, decision design and internal tooling. These were my contributions around the system, not ownership of the underlying machine-learning models."
          />

          <div className="grid gap-4 md:grid-cols-2">
            {contributions.map((item) => (
              <div
                key={item.number}
                className="rounded-xl border border-[#D9D4C9] bg-[#F8F6F0] p-7"
              >
                <p className="text-sm font-semibold text-[#D94B36]">
                  {item.number}
                </p>
                <h3 className="mt-3 text-xl font-semibold">
                  {item.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {item.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex gap-3 text-sm leading-6 text-[#68665F]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D94B36]" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* PRODUCT THINKING */}
        <section className="border-t border-[#D9D4C9] py-16">
          <SectionHeading
            eyebrow="07 / Product thinking"
            title="The trade-offs behind the workflow"
            description="The work highlighted a number of product trade-offs that matter when deploying AI in operational decision-making."
          />

          <div className="space-y-4">
            <div className="grid gap-3 border-b border-[#D9D4C9] pb-5 md:grid-cols-[1fr_2fr]">
              <h3 className="font-semibold">Automation vs. control</h3>
              <p className="text-sm leading-7 text-[#68665F]">
                More automation can increase throughput, but incorrect
                decisions can create operational and user-facing problems.
                Human escalation is a necessary control for uncertain cases.
              </p>
            </div>
            <div className="grid gap-3 border-b border-[#D9D4C9] pb-5 md:grid-cols-[1fr_2fr]">
              <h3 className="font-semibold">Similarity vs. certainty</h3>
              <p className="text-sm leading-7 text-[#68665F]">
                Two visually similar images are not necessarily the same
                transaction. Duplicate decisions need contextual evidence,
                not just visual resemblance.
              </p>
            </div>
            <div className="grid gap-3 border-b border-[#D9D4C9] pb-5 md:grid-cols-[1fr_2fr]">
              <h3 className="font-semibold">Throughput vs. quality</h3>
              <p className="text-sm leading-7 text-[#68665F]">
                Processing more receipts is valuable only when downstream
                data remains consistent and exceptions are handled safely.
              </p>
            </div>
            <div className="grid gap-3 border-b border-[#D9D4C9] pb-5 md:grid-cols-[1fr_2fr]">
              <h3 className="font-semibold">Model output vs. evidence</h3>
              <p className="text-sm leading-7 text-[#68665F]">
                AI-generated outputs need independent validation. An
                extracted value should not become a final decision simply
                because the model returned it.
              </p>
            </div>
          </div>
        </section>

        {/* FUTURE ROADMAP */}
        <section className="border-t border-[#D9D4C9] py-16">
          <SectionHeading
            eyebrow="08 / What I would improve next"
            title="Turning operational findings into a product roadmap"
            description="These are proposed improvements based on the problems investigated. They are recommendations, not features I am claiming to have shipped."
          />

          <div className="grid gap-4 sm:grid-cols-2">
            {futureImprovements.map((item, index) => (
              <div
                key={item.title}
                className="rounded-xl border border-[#D9D4C9] p-6"
              >
                <p className="text-xs font-semibold uppercase tracking-widest text-[#D94B36]">
                  Opportunity 0{index + 1}
                </p>
                <h3 className="mt-3 text-lg font-semibold">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#68665F]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* LEARNINGS */}
        <section className="border-t border-[#D9D4C9] py-16">
          <SectionHeading
            eyebrow="09 / Key takeaways"
            title="What this experience taught me about AI products"
          />

          <div className="rounded-2xl bg-[#191919] p-8 text-[#F4F1E9] md:p-10">
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#D98A76]">
                  01
                </p>
                <h3 className="mt-3 text-xl font-semibold">
                  AI reliability is a product problem.
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#C5C0B6]">
                  Model outputs, validation rules, exception handling and
                  user impact all need to be considered together.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#D98A76]">
                  02
                </p>
                <h3 className="mt-3 text-xl font-semibold">
                  Exceptions reveal product gaps.
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#C5C0B6]">
                  Repeated operational failures can reveal missing product
                  rules, inadequate context or unclear decision boundaries.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#D98A76]">
                  03
                </p>
                <h3 className="mt-3 text-xl font-semibold">
                  Human oversight must be intentional.
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#C5C0B6]">
                  Human review should be designed into the workflow, with
                  clear escalation conditions and review checkpoints.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#D98A76]">
                  04
                </p>
                <h3 className="mt-3 text-xl font-semibold">
                  Operational tools are product surfaces too.
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#C5C0B6]">
                  Improving internal workflows, data visibility and
                  documentation can remove friction for the people
                  operating a product every day.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SCOPE AND CREDIBILITY */}
        <section className="border-t border-[#D9D4C9] py-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#D94B36]">
            Scope and transparency
          </p>
          <div className="mt-5 max-w-4xl space-y-4 text-sm leading-7 text-[#68665F]">
            <p>
              I contributed to the operational workflow, AI-assisted review,
              validation, quality investigation, escalation design and
              internal tooling described in this case study.
            </p>
            <p>
              The underlying OCR, LLM and image-similarity models were not
              developed or trained by me. The workflow diagram is a
              conceptual product-level representation. The future roadmap
              contains recommendations rather than completed releases.
            </p>
            <p>
              Internal customer information, receipt examples, confidential
              thresholds, private endpoints and non-public operational
              identifiers have been excluded.
            </p>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-[#D9D4C9] pt-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold">
                More product work
              </p>
              <p className="mt-1 text-sm text-[#77736B]">
                Explore the other projects in my portfolio.
              </p>
            </div>
            <div className="flex flex-wrap gap-5 text-sm font-semibold">
              <a
                href="/work/voucher-operations"
                className="hover:text-[#D94B36]"
              >
                Voucher Operations →
              </a>
              <a href="/" className="hover:text-[#D94B36]">
                Back to portfolio →
              </a>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
