
const projects = [
  {
    number: "01",
    category: "AI PRODUCTS · HUMAN-IN-THE-LOOP",
    title: "Designing an AI-powered receipt review workflow",
    description:
      "Building a human-in-the-loop review process that balances automation, operational efficiency and decision reliability.",
    href: "/work/ai-review-workflow",
    color: "bg-[#DCE3D5]",
  },
  {
    number: "02",
    category: "PRODUCT OPERATIONS · WORKFLOW DESIGN",
    title: "Improving voucher operations and reviewer experience",
    description:
      "Investigating operational bottlenecks and translating reviewer challenges into better workflows and internal tooling.",
    href: "/work/voucher-operations",
    color: "bg-[#E9DED5]",
  },
  {
    number: "03",
    category: "ENTERPRISE SAAS · DEPLOYMENT",
    title: "Understanding complex enterprise SaaS workflows",
    description:
      "Mapping platform processes, analysing APIs and validating data across interconnected product modules.",
    href: "/work/saas-workflows",
    color: "bg-[#E5E2D8]",
  },
  {
    number: "04",
    category: "CUSTOMER ANALYTICS · RETENTION",
    title: "Customer lifetime analytics and retention intelligence",
    description:
      "Exploring churn patterns, customer lifetime value and opportunities for more informed product decisions.",
    href: "/work/customer-lifetime-analytics",
    color: "bg-[#DCE3D5]",
  },
  {
    number: "05",
    category: "PERSONALISATION · RECOMMENDATION SYSTEMS",
    title: "Turning customer behaviour into product recommendations",
    description:
      "Combining customer sentiment, behavioural segmentation and recommendation techniques.",
    href: "/work/ecommerce-personalisation",
    color: "bg-[#E9DED5]",
  },
];

const capabilities = [
  {
    title: "Product discovery",
    detail:
      "Investigating user problems, operational friction and opportunities to improve products.",
  },
  {
    title: "Workflow design",
    detail:
      "Mapping user journeys, decision paths, exceptions and processes that need improvement.",
  },
  {
    title: "AI and automation",
    detail:
      "Exploring LLM-powered workflows, human oversight and responsible automation.",
  },
  {
    title: "Product execution",
    detail:
      "Translating requirements into documentation, acceptance criteria and test scenarios.",
  },
];

const process = [
  ["01", "Understand", "Identify the problem and the people experiencing it."],
  ["02", "Investigate", "Research, analyse data and find the root cause."],
  ["03", "Define", "Clarify requirements, priorities and success criteria."],
  ["04", "Design", "Map workflows, user journeys and possible solutions."],
  ["05", "Validate", "Test assumptions, gather feedback and refine."],
  ["06", "Improve", "Measure outcomes and identify what should happen next."],
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F4F1E9] text-[#191919]">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-10">
        <a href="#" className="font-serif text-3xl font-bold tracking-tight">
          AG<span className="text-[#D94B36]">.</span>
        </a>
        <div className="hidden items-center gap-8 text-sm md:flex">
          <a href="#work" className="hover:text-[#D94B36]">Selected work</a>
          <a href="#lab" className="hover:text-[#D94B36]">Product Lab</a>
          <a href="#about" className="hover:text-[#D94B36]">About</a>
          <a href="#contact" className="hover:text-[#D94B36]">Contact</a>
        </div>
        <a href="#contact" className="border border-[#191919] px-4 py-2 text-xs transition hover:bg-[#191919] hover:text-white">
          Let's talk ↗
        </a>
      </nav>

      <header className="mx-auto max-w-7xl px-6 pb-28 pt-20 md:px-10 md:pb-36 md:pt-32">
        <p className="mb-8 font-mono text-xs tracking-[0.2em] text-[#D94B36]">
          PRODUCT THINKER · AI & TECHNOLOGY · BENGALURU, INDIA
        </p>
        <h1 className="max-w-5xl font-serif text-6xl leading-[0.98] tracking-tight md:text-8xl lg:text-[108px]">
          I turn complex problems into{" "}
          <span className="italic text-[#D94B36]">thoughtful</span>{" "}
          products.
        </h1>
        <div className="mt-12 grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5 md:col-start-7">
            <p className="text-lg leading-8 text-black/65">
              I work at the intersection of product operations, data and AI.
              I enjoy understanding how things break, why people struggle
              with them, and how better products can make a difference.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#work" className="bg-[#191919] px-6 py-4 text-sm text-white transition hover:bg-[#D94B36]">
                Explore my work ↘
              </a>
              <a href="#about" className="border border-black/25 px-6 py-4 text-sm transition hover:border-black">
                A little about me
              </a>
            </div>
          </div>
        </div>
        <div className="mt-24 flex items-center justify-between border-t border-black/20 pt-5">
          <span className="font-mono text-[10px] tracking-widest text-black/50">SCROLL TO EXPLORE</span>
          <span className="font-mono text-[10px] tracking-widest text-black/50">PORTFOLIO / 2026</span>
        </div>
      </header>

      <section id="work" className="bg-[#191919] px-6 py-24 text-[#F4F1E9] md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="mb-4 font-mono text-xs tracking-widest text-[#D94B36]">01 / SELECTED WORK</p>
              <h2 className="font-serif text-5xl md:text-7xl">Problems worth solving.</h2>
            </div>
            <p className="max-w-xs text-sm leading-6 text-white/50">
              A collection of product operations, AI workflow and analytical projects. Each one taught me something different.
            </p>
          </div>

          <div className="divide-y divide-white/20 border-y border-white/20">
            {projects.map((project) => (
              <a key={project.number} href={project.href} className="group grid gap-6 py-9 transition md:grid-cols-12 md:items-center">
                <span className="font-mono text-sm text-[#D94B36] md:col-span-1">{project.number}</span>
                <div className="md:col-span-5">
                  <p className="mb-3 font-mono text-[10px] tracking-widest text-white/45">{project.category}</p>
                  <h3 className="max-w-xl font-serif text-3xl leading-tight transition group-hover:text-[#D94B36] md:text-4xl">{project.title}</h3>
                </div>
                <p className="text-sm leading-7 text-white/55 md:col-span-5">{project.description}</p>
                <span className="text-2xl transition group-hover:translate-x-2 group-hover:text-[#D94B36] md:col-span-1">↗</span>
              </a>
            ))}
          </div>
          <p className="mt-6 text-xs text-white/40">Case study pages are being assembled.</p>
        </div>
      </section>

      <section id="lab" className="px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 font-mono text-xs tracking-widest text-[#D94B36]">02 / THE PRODUCT LAB</p>
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <h2 className="font-serif text-5xl leading-tight md:text-7xl">
                Less talking about products. More <span className="italic text-[#D94B36]">playing</span> with ideas.
              </h2>
            </div>
            <div className="flex flex-col justify-end md:col-span-4 md:col-start-9">
              <p className="text-base leading-8 text-black/60">
                A space for experiments, interactive prototypes and product decisions. Ideas are more interesting when you can actually explore them.
              </p>
            </div>
          </div>

          <div className="mt-16 grid gap-5 md:grid-cols-3">
            <article className="flex min-h-72 flex-col justify-between bg-[#DCE3D5] p-7">
              <span className="font-mono text-xs text-[#D94B36]">LAB / 01</span>
              <div>
                <h3 className="font-serif text-3xl">Experiments</h3>
                <p className="mt-4 text-sm leading-7 text-black/60">Small explorations of product problems, assumptions and ideas.</p>
              </div>
            </article>
            <article className="flex min-h-72 flex-col justify-between bg-[#E9DED5] p-7">
              <span className="font-mono text-xs text-[#D94B36]">LAB / 02</span>
              <div>
                <h3 className="font-serif text-3xl">Prototypes</h3>
                <p className="mt-4 text-sm leading-7 text-black/60">Interactive concepts that let people experience an idea.</p>
                <p className="mt-4 text-xs text-black/45">First prototype coming soon.</p>
              </div>
            </article>
            <article className="flex min-h-72 flex-col justify-between bg-[#E5E2D8] p-7">
              <span className="font-mono text-xs text-[#D94B36]">LAB / 03</span>
              <div>
                <h3 className="font-serif text-3xl">Decision logs</h3>
                <p className="mt-4 text-sm leading-7 text-black/60">The reasoning, trade-offs and questions behind product decisions.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-[#DCE3D5] px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 font-mono text-xs tracking-widest text-[#D94B36]">03 / WHAT I DO</p>
          <h2 className="max-w-3xl font-serif text-5xl md:text-7xl">
            Connecting the dots between problems and possibilities.
          </h2>
          <div className="mt-16 grid gap-10 sm:grid-cols-2">
            {capabilities.map((item, index) => (
              <article key={item.title} className="border-t border-black/25 pt-6">
                <p className="font-mono text-xs text-[#D94B36]">0{index + 1}</p>
                <h3 className="mt-5 font-serif text-3xl">{item.title}</h3>
                <p className="mt-4 max-w-md text-sm leading-7 text-black/60">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 font-mono text-xs tracking-widest text-[#D94B36]">04 / HOW I WORK</p>
          <h2 className="font-serif text-5xl md:text-7xl">A little structure. A lot of curiosity.</h2>
          <div className="mt-16 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {process.map(([number, title, detail]) => (
              <article key={number} className="border-t border-black/20 pt-5">
                <p className="font-mono text-xs text-[#D94B36]">{number}</p>
                <h3 className="mt-4 font-serif text-3xl">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-black/60">{detail}</p>
              </article>
            ))}
          </div>

          <div className="mt-24 border-t border-black/20 pt-10">
            <p className="mb-6 font-mono text-xs tracking-widest text-[#D94B36]">TOOLS I WORK WITH</p>
            <div className="flex flex-wrap gap-3">
              {["SQL", "Python", "Power BI", "Advanced Excel", "Jira", "Notion", "Postman", "REST APIs", "LLM Workflows", "Figma", "MySQL", "MongoDB", "ChatGPT", "Gemini", "Claude"].map((tool) => (
                <span key={tool} className="border border-black/20 px-4 py-3 text-sm">{tool}</span>
              ))}
            </div>
            <p className="mt-5 text-xs leading-6 text-black/45">
              Tools reflect a mix of professional experience, project work and portfolio prototyping.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#191919] px-6 py-24 text-[#F4F1E9] md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 font-mono text-xs tracking-widest text-[#D94B36]">05 / EXPERIENCE</p>
          <h2 className="font-serif text-5xl md:text-7xl">Learning by doing.</h2>
          <div className="mt-16 space-y-0">
            <article className="grid gap-4 border-t border-white/20 py-8 md:grid-cols-12">
              <p className="font-mono text-xs text-[#D94B36] md:col-span-3">SEP 2026 — PRESENT</p>
              <div className="md:col-span-6">
                <h3 className="font-serif text-3xl">Product Operations Intern</h3>
                <p className="mt-2 text-sm text-white/55">Nudge · Bengaluru</p>
                <p className="mt-4 text-sm leading-7 text-white/60">Working on AI-assisted operations, review workflows, automation and internal product tooling.</p>
              </div>
              <p className="text-sm text-white/45 md:col-span-3">Product Operations · AI · Workflow Design</p>
            </article>
            <article className="grid gap-4 border-t border-white/20 py-8 md:grid-cols-12">
              <p className="font-mono text-xs text-[#D94B36] md:col-span-3">FEB — MAY 2026</p>
              <div className="md:col-span-6">
                <h3 className="font-serif text-3xl">Deployment Intern</h3>
                <p className="mt-2 text-sm text-white/55">Loyalytics.ai · Bengaluru</p>
                <p className="mt-4 text-sm leading-7 text-white/60">Analysed enterprise SaaS workflows, documented data flows and supported API validation and testing.</p>
              </div>
              <p className="text-sm text-white/45 md:col-span-3">SaaS · APIs · Data Validation</p>
            </article>
            <article className="grid gap-4 border-t border-white/20 py-8 md:grid-cols-12">
              <p className="font-mono text-xs text-[#D94B36] md:col-span-3">MAY — JUL 2025</p>
              <div className="md:col-span-6">
                <h3 className="font-serif text-3xl">Business Analyst Intern</h3>
                <p className="mt-2 text-sm text-white/55">Exabyte Infotech · Kolkata</p>
                <p className="mt-4 text-sm leading-7 text-white/60">Worked on requirements, process mapping, data workflows and analytics dashboards.</p>
              </div>
              <p className="text-sm text-white/45 md:col-span-3">Business Analysis · Analytics</p>
            </article>
          </div>
        </div>
      </section>

      <section id="about" className="px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex aspect-[4/5] items-center justify-center overflow-hidden bg-[#E5E2D8]">
              <div className="aspect-[4/5] overflow-hidden bg-[#E5E2D8]">
                <img
                  src="profile.png"
                  alt="Alekhya Ghosh"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
            <p className="mt-3 font-mono text-[10px] tracking-widest text-black/45">YOUR PHOTO WILL GO HERE</p>
          </div>
          <div className="flex flex-col justify-center md:col-span-6 md:col-start-7">
            <p className="mb-4 font-mono text-xs tracking-widest text-[#D94B36]">06 / A LITTLE ABOUT ME</p>
            <h2 className="font-serif text-5xl leading-tight md:text-6xl">Curious by nature. Analytical by habit.</h2>
            <div className="mt-8 space-y-5 text-base leading-8 text-black/65">
              <p>My background in business analytics and experience across product operations and enterprise software have shaped how I approach problems.</p>
              <p>I like understanding systems, asking uncomfortable questions and finding the small details that make a product work better.</p>
              <p>Outside work, you'll probably find me running, taking photographs, exploring somewhere new or reading about something I wasn't supposed to spend three hours researching.</p>
            </div>
            <p className="mt-8 font-serif text-2xl italic text-[#D94B36]">Always curious. Never quite done learning.</p>
          </div>
        </div>
      </section>

      <footer id="contact" className="bg-[#D94B36] px-6 py-24 text-white md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">
          <p className="mb-6 font-mono text-xs tracking-widest text-white/70">07 / LET'S CONNECT</p>
          <h2 className="max-w-4xl font-serif text-6xl leading-tight md:text-8xl">
            Good products begin with good conversations.
          </h2>
          <div className="mt-16 flex flex-wrap items-center justify-between gap-8 border-t border-white/30 pt-8">
            <div>
              <p className="text-sm text-white/70">Have something interesting in mind?</p>
              <a href="mailto:alekhya.work1@gmail.com" className="mt-3 block text-xl underline underline-offset-4 md:text-2xl">
                alekhya.work1@gmail.com
              </a>
            </div>

            <div className="flex flex-wrap gap-6 text-sm">
              <a
                href="https://www.linkedin.com/in/alekhya-ghosh-gbs/"
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                LinkedIn ↗
              </a>

              <a
                href="https://github.com/Alekhya-Ghosh"
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                GitHub ↗
              </a>

              <a
                href="https://drive.google.com/file/d/1NjhzAHy2JdkNQjvk04UchaS1xBDAAYsf/view"
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                View CV ↗
              </a>
            </div>
          </div>
          <div className="mt-20 flex justify-between border-t border-white/30 pt-6 text-xs text-white/65">
            <span>© 2026 Alekhya Ghosh</span>
            <span>Made with curiosity.</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
