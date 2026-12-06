
const modules = [
  "Customer Profiles",
  "Loyalty Programs",
  "Campaigns",
  "Coupon Redemption",
  "Journey Workflows",
  "Service",
];

const activities = [
  {
    number: "01",
    title: "Map platform workflows",
    description:
      "Document data flows across six platform modules to understand how information moves through the system.",
  },
  {
    number: "02",
    title: "Understand API behaviour",
    description:
      "Analyse REST API requests, inputs and outputs using Postman to understand integration behaviour.",
  },
  {
    number: "03",
    title: "Validate data",
    description:
      "Use SQL queries to validate data across platform modules and investigate inconsistencies.",
  },
  {
    number: "04",
    title: "Support testing",
    description:
      "Participate in System Integration Testing and User Acceptance Testing to verify expected behaviour.",
  },
  {
    number: "05",
    title: "Coordinate and document",
    description:
      "Maintain operational documentation and coordinate observations with Product, Engineering and QA.",
  },
];

const responsibilities = [
  {
    title: "Data flow documentation",
    description:
      "Documented data flows across six platform modules and maintained structured knowledge of platform processes.",
  },
  {
    title: "REST API analysis",
    description:
      "Used Postman to inspect API architecture, understand request inputs and map response outputs.",
  },
  {
    title: "SQL validation",
    description:
      "Performed data validation across modules to support consistency checks and issue investigation.",
  },
  {
    title: "SIT and UAT support",
    description:
      "Participated in testing activities, helping verify system behaviour against expected outcomes.",
  },
];

function Arrow() {
  return (
    <div className="flex h-9 items-center justify-center text-xl text-[#A9A49A]">
      ↓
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
    <article className="w-full rounded-xl border border-[#191919]/15 bg-white/60 p-5">
      <p className="text-xs font-semibold tracking-widest text-[#D94B36]">
        {number}
      </p>
      <h3 className="mt-3 font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-[#66645F]">{description}</p>
    </article>
  );
}

export default function SaaSWorkflows() {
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
          Case study 03 / Enterprise SaaS · Deployment operations
        </p>

        <h1 className="max-w-4xl font-serif text-5xl leading-[1.08] tracking-tight md:text-7xl">
          Understanding and Validating Enterprise SaaS Workflows
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-8 text-[#66645F]">
          Exploring how enterprise platform modules interact through data
          flows, APIs and validation processes, while supporting reliable
          implementation and testing.
        </p>

        <div className="mt-14 grid gap-8 border-y border-[#191919]/15 py-7 sm:grid-cols-3">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#77736B]">
              Role
            </p>
            <p className="mt-2 font-medium">Deployment Intern</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-[#77736B]">
              Organisation
            </p>
            <p className="mt-2 font-medium">Loyalytics.ai</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-[#77736B]">
              Focus
            </p>
            <p className="mt-2 font-medium">
              SaaS workflows · APIs · Data validation · Testing
            </p>
          </div>
        </div>
      </section>

      {/* CONTEXT */}
      <section className="bg-[#DCE3D5] px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D94B36]">
              01 / The context
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
              Understanding the system before supporting its implementation.
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-[#454841]">
            <p>
              Enterprise SaaS platforms involve multiple interconnected
              modules, each responsible for different business capabilities.
              Understanding how these modules exchange information is
              essential for deployment, troubleshooting and validation.
            </p>
            <p>
              During my deployment internship, I worked on understanding
              platform data flows, analysing REST APIs, validating information
              through SQL and supporting SIT and UAT activities.
            </p>
            <p className="font-medium text-[#191919]">
              My focus was to make platform behaviour easier to understand,
              validate and communicate across teams.
            </p>
          </div>
        </div>
      </section>

      {/* PLATFORM MODULES */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D94B36]">
          02 / Platform landscape
        </p>

        <h2 className="mt-5 max-w-3xl font-serif text-4xl leading-tight md:text-5xl">
          Six modules. Multiple interconnected workflows.
        </h2>

        <p className="mt-5 max-w-2xl leading-8 text-[#66645F]">
          I documented data flows across six platform modules, building a
          clearer understanding of their functional areas and information
          movement.
        </p>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((module, index) => (
            <div
              key={module}
              className="rounded-xl border border-[#191919]/15 bg-white/50 p-6"
            >
              <p className="text-xs font-semibold tracking-widest text-[#D94B36]">
                MODULE 0{index + 1}
              </p>
              <h3 className="mt-5 text-lg font-semibold">{module}</h3>
            </div>
          ))}
        </div>

        <p className="mt-6 text-xs leading-6 text-[#77736B]">
          These are the six modules covered in my documentation work. Their
          placement here is illustrative and does not represent a verified
          technical dependency architecture.
        </p>
      </section>

      {/* WORKFLOW */}
      <section className="bg-[#191919] px-6 py-24 text-[#F4F1E9]">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E78A76]">
            03 / My approach
          </p>

          <h2 className="mt-5 max-w-3xl font-serif text-4xl leading-tight md:text-5xl">
            From understanding system behaviour to validating it.
          </h2>

          <p className="mt-6 max-w-2xl leading-8 text-white/65">
            My work followed a practical sequence: understand the workflow,
            inspect its interfaces, validate the underlying data and support
            testing.
          </p>

          <div className="mx-auto mt-14 flex max-w-2xl flex-col items-center">
            {activities.map((activity, index) => (
              <div
                key={activity.number}
                className="flex w-full flex-col items-center"
              >
                <article className="w-full rounded-xl border border-white/15 bg-white/[0.06] p-6">
                  <p className="text-xs font-semibold tracking-widest text-[#E78A76]">
                    {activity.number}
                  </p>
                  <h3 className="mt-3 text-lg font-semibold text-white">
                    {activity.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-white/60">
                    {activity.description}
                  </p>
                </article>
                {index !== activities.length - 1 && <Arrow />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTRIBUTIONS */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D94B36]">
          04 / Key contributions
        </p>

        <h2 className="mt-5 max-w-3xl font-serif text-4xl leading-tight md:text-5xl">
          Connecting technical details with operational understanding.
        </h2>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {responsibilities.map((item, index) => (
            <article
              key={item.title}
              className="rounded-xl border border-[#191919]/15 bg-white/50 p-7"
            >
              <p className="text-xs font-semibold tracking-widest text-[#D94B36]">
                CONTRIBUTION 0{index + 1}
              </p>
              <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#66645F]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* COLLABORATION */}
      <section className="bg-[#DCE3D5] px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D94B36]">
              05 / Cross-functional collaboration
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
              Making technical information usable across teams.
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-[#454841]">
            <p>
              I worked with Product, Engineering and QA teams to support
              platform understanding, validation and testing activities.
            </p>
            <p>
              I maintained operational documentation covering backend data
              entities and client-facing templates, helping keep relevant
              information organised and accessible.
            </p>
            <p>
              The experience strengthened my ability to translate technical
              observations into structured documentation and communicate
              them across different functional teams.
            </p>
          </div>
        </div>
      </section>

      {/* LEARNINGS */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D94B36]">
          06 / What I learned
        </p>

        <h2 className="mt-6 max-w-4xl font-serif text-4xl leading-tight md:text-6xl">
          A product is more than what users see. It is also the systems,
          data and workflows that make the experience work.
        </h2>

        <p className="mt-8 max-w-2xl text-base leading-8 text-[#66645F]">
          This experience gave me a stronger understanding of enterprise
          SaaS operations, API behaviour, data validation and the role of
          cross-functional collaboration in reliable product delivery.
        </p>
      </section>

      {/* FOOTER */}
      <footer className="mx-auto flex max-w-6xl flex-col gap-6 border-t border-[#191919]/15 px-6 py-12 sm:flex-row sm:items-center sm:justify-between">
        <a href="/" className="text-sm text-[#66645F] hover:text-[#D94B36]">
          ← Return to all projects
        </a>
        <a
          href="/work/customer-lifetime-analytics"
          className="text-sm font-semibold hover:text-[#D94B36]"
        >
          Next case study: Customer Analytics →
        </a>
      </footer>
    </main>
  );
}
