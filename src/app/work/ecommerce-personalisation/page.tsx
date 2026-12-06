
const metrics = [
  { value: "99,224", label: "Customer reviews analysed" },
  { value: "93,358", label: "Unique customers" },
  { value: "4", label: "K-Means clusters" },
];

const rfmSegments = [
  {
    name: "Power Customers",
    description: "Recent, frequent and high-value customers.",
    action: "Recognise loyalty and encourage repeat purchases.",
  },
  {
    name: "Loyal Customers",
    description: "Customers with consistent purchase behaviour.",
    action: "Strengthen engagement and cross-category discovery.",
  },
  {
    name: "Big Spenders",
    description: "Customers with high monetary contribution.",
    action: "Explore premium products and relevant recommendations.",
  },
  {
    name: "Dormant Customers",
    description: "Customers with a longer time since their last purchase.",
    action: "Test targeted re-engagement campaigns.",
  },
];

const pipeline = [
  {
    number: "01",
    title: "Customer and review data",
    description:
      "Work with customer, order, product and review information from the Olist Brazilian e-commerce dataset.",
  },
  {
    number: "02",
    title: "RFM feature engineering",
    description:
      "Calculate Recency, Frequency and Monetary metrics to describe customer purchase behaviour.",
  },
  {
    number: "03",
    title: "Customer segmentation",
    description:
      "Standardise RFM features and apply K-Means clustering to identify behavioural groups.",
  },
  {
    number: "04",
    title: "Review sentiment exploration",
    description:
      "Explore review text with VADER and TextBlob as an additional source of customer feedback signals.",
  },
  {
    number: "05",
    title: "Product similarity",
    description:
      "Build product-category profiles and use TF-IDF with cosine similarity to identify related products.",
  },
  {
    number: "06",
    title: "Recommendation output",
    description:
      "Rank similar products and use a popularity-based fallback when product-specific recommendations are unavailable.",
  },
];

const recommendations = [
  {
    title: "Power customers",
    description:
      "Use loyalty-focused experiences and relevant product discovery to encourage continued engagement.",
  },
  {
    title: "At-risk and dormant customers",
    description:
      "Use recency signals to identify customers who may benefit from carefully targeted re-engagement.",
  },
  {
    title: "High-value customers",
    description:
      "Explore premium product recommendations and complementary categories based on purchase behaviour.",
  },
  {
    title: "Product discovery",
    description:
      "Use category similarity to surface related products and make browsing more relevant.",
  },
];

function Metric({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div>
      <p className="font-serif text-5xl text-[#D94B36] md:text-6xl">
        {value}
      </p>
      <p className="mt-3 max-w-44 text-sm leading-6 text-[#66645F]">
        {label}
      </p>
    </div>
  );
}

function StepCard({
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
      <p className="mt-2 text-sm leading-6 text-[#66645F]">
        {description}
      </p>
    </article>
  );
}

function Arrow() {
  return (
    <div className="flex h-9 items-center justify-center text-xl text-[#A9A49A]">
      ↓
    </div>
  );
}

export default function EcommercePersonalisation() {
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
          Case study 05 / Academic project · Personalisation
        </p>

        <h1 className="max-w-4xl font-serif text-5xl leading-[1.08] tracking-tight md:text-7xl">
          E-commerce Personalisation & Customer Intelligence
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-8 text-[#66645F]">
          Exploring how customer purchase behaviour, review signals and
          product similarity can be combined to support more relevant
          e-commerce experiences.
        </p>

        <div className="mt-14 grid gap-8 border-y border-[#191919]/15 py-7 sm:grid-cols-3">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#77736B]">
              Project
            </p>
            <p className="mt-2 font-medium">Personalisation Tactics in E-commerce</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-[#77736B]">
              Dataset
            </p>
            <p className="mt-2 font-medium">Olist Brazilian E-commerce</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-[#77736B]">
              Tools
            </p>
            <p className="mt-2 font-medium">
              Python · RFM · K-Means · NLP · TF-IDF
            </p>
          </div>
        </div>

        <div className="mt-5 inline-flex rounded-full border border-[#191919]/15 px-4 py-2 text-xs text-[#66645F]">
          Academic project · Historical public dataset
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
              Every customer leaves a different trail.
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-[#454841]">
            <p>
              E-commerce platforms generate large amounts of behavioural,
              transactional and review data. However, treating every customer
              in the same way can overlook meaningful differences in
              purchasing behaviour.
            </p>
            <p>
              The project explored how customers could be segmented using
              transaction patterns, how review text could provide additional
              feedback signals, and how product similarity could support
              more relevant discovery.
            </p>
            <p className="font-medium text-[#191919]">
              The objective was to connect customer understanding with
              practical personalisation approaches.
            </p>
          </div>
        </div>
      </section>

      {/* DATASET */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D94B36]">
          02 / Dataset overview
        </p>

        <h2 className="mt-5 max-w-3xl font-serif text-4xl leading-tight md:text-5xl">
          Understanding customers through their transactions and reviews.
        </h2>

        <div className="mt-14 grid gap-10 border-y border-[#191919]/15 py-10 sm:grid-cols-3">
          {metrics.map((metric) => (
            <Metric
              key={metric.label}
              value={metric.value}
              label={metric.label}
            />
          ))}
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-[#191919]/15 bg-white/50 p-7">
            <h3 className="text-lg font-semibold">Data used</h3>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-[#66645F]">
              <li>• Customer and order information</li>
              <li>• Delivered order-line transactions</li>
              <li>• Product category information</li>
              <li>• Customer review text and ratings</li>
            </ul>
          </div>

          <div className="rounded-xl border border-[#191919]/15 bg-white/50 p-7">
            <h3 className="text-lg font-semibold">Analytical objectives</h3>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-[#66645F]">
              <li>• Understand customer value and purchase patterns</li>
              <li>• Identify behavioural customer groups</li>
              <li>• Explore customer feedback</li>
              <li>• Surface similar products for discovery</li>
            </ul>
          </div>
        </div>
      </section>

      {/* PIPELINE */}
      <section className="bg-[#191919] px-6 py-24 text-[#F4F1E9]">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E78A76]">
            03 / Solution approach
          </p>

          <h2 className="mt-5 max-w-3xl font-serif text-4xl leading-tight md:text-5xl">
            A connected analytical pipeline for customer understanding.
          </h2>

          <p className="mt-6 max-w-2xl leading-8 text-white/65">
            The project brought together transactional analysis, behavioural
            segmentation, exploratory sentiment analysis and content-based
            product similarity.
          </p>

          <div className="mx-auto mt-14 flex max-w-2xl flex-col items-center">
            {pipeline.map((step, index) => (
              <div
                key={step.number}
                className="flex w-full flex-col items-center"
              >
                <article className="w-full rounded-xl border border-white/15 bg-white/[0.06] p-6">
                  <p className="text-xs font-semibold tracking-widest text-[#E78A76]">
                    {step.number}
                  </p>
                  <h3 className="mt-3 text-lg font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-white/60">
                    {step.description}
                  </p>
                </article>
                {index !== pipeline.length - 1 && <Arrow />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RFM */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D94B36]">
          04 / Customer segmentation
        </p>

        <h2 className="mt-5 max-w-3xl font-serif text-4xl leading-tight md:text-5xl">
          RFM analysis: understanding customer value beyond revenue.
        </h2>

        <p className="mt-6 max-w-2xl leading-8 text-[#66645F]">
          Recency, Frequency and Monetary value were used to describe customer
          purchase behaviour. The features were standardised before applying
          K-Means clustering with four clusters.
        </p>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {[
            {
              letter: "R",
              title: "Recency",
              description: "How recently did the customer purchase?",
            },
            {
              letter: "F",
              title: "Frequency",
              description: "How often did the customer purchase?",
            },
            {
              letter: "M",
              title: "Monetary",
              description: "How much did the customer spend?",
            },
          ].map((item) => (
            <div
              key={item.letter}
              className="rounded-xl border border-[#191919]/15 bg-white/50 p-7"
            >
              <p className="font-serif text-5xl text-[#D94B36]">
                {item.letter}
              </p>
              <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-[#66645F]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <h3 className="mt-16 font-serif text-3xl">Behavioural segments</h3>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {rfmSegments.map((segment, index) => (
            <article
              key={segment.name}
              className="rounded-xl border border-[#191919]/15 bg-white/50 p-7"
            >
              <p className="text-xs font-semibold tracking-widest text-[#D94B36]">
                SEGMENT 0{index + 1}
              </p>
              <h4 className="mt-5 text-xl font-semibold">{segment.name}</h4>
              <p className="mt-3 text-sm leading-7 text-[#66645F]">
                {segment.description}
              </p>
              <p className="mt-5 border-t border-[#191919]/10 pt-4 text-sm leading-7">
                <span className="font-semibold">Potential action: </span>
                {segment.action}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-7 text-xs leading-6 text-[#77736B]">
          The four clusters were interpreted using business-facing segment
          labels. These labels are descriptive interpretations of the
          clustering, not four separate predictive models.
        </p>
      </section>

      {/* SENTIMENT */}
      <section className="bg-[#DCE3D5] px-6 py-24">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D94B36]">
              05 / Review sentiment
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
              Customer reviews add another layer of context.
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-[#454841]">
            <p>
              The project explored review text using VADER and TextBlob to
              derive sentiment signals alongside customer ratings.
            </p>
            <p>
              The analysis considered themes such as product quality, value
              for money, delivery experience and product-description
              mismatches.
            </p>
            <p className="font-medium text-[#191919]">
              Review text can provide qualitative context that transaction
              metrics alone cannot capture.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-6xl rounded-xl border border-[#191919]/15 bg-white/50 p-7 sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#A83D2D]">
            Methodological limitation
          </p>
          <h3 className="mt-4 text-xl font-semibold">
            Sentiment results require careful interpretation.
          </h3>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-[#66645F]">
            The review dataset contains Portuguese text, while the project
            used VADER and TextBlob resources designed primarily for English.
            This language mismatch can distort sentiment classifications.
            The sentiment output should therefore be treated as exploratory,
            not as a validated measure of customer satisfaction.
          </p>
        </div>
      </section>

      {/* RECOMMENDATION ENGINE */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D94B36]">
              06 / Product recommendations
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
              Helping customers discover related products.
            </h2>
            <p className="mt-6 leading-8 text-[#66645F]">
              A content-based recommendation prototype was developed using
              TF-IDF and cosine similarity. Product-category information was
              used to create product profiles and calculate similarity.
            </p>
          </div>

          <div className="rounded-xl border border-[#191919]/15 bg-white/50 p-7">
            <h3 className="text-lg font-semibold">Recommendation logic</h3>

            <div className="mt-7 space-y-3">
              {[
                "Product category information",
                "TF-IDF feature representation",
                "Cosine similarity scoring",
                "Product ranking and deduplication",
                "Popularity-based fallback",
              ].map((item, index) => (
                <div key={item}>
                  <div className="rounded-lg border border-[#191919]/10 bg-[#F4F1E9] p-4 text-sm font-medium">
                    <span className="mr-3 text-[#D94B36]">
                      0{index + 1}
                    </span>
                    {item}
                  </div>
                  {index !== 4 && (
                    <div className="py-1 text-center text-[#A9A49A]">↓</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          <article className="rounded-xl border border-[#191919]/15 bg-white/50 p-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#D94B36]">
              Similarity-based recommendation
            </p>
            <h3 className="mt-4 text-xl font-semibold">
              Find related products
            </h3>
            <p className="mt-3 text-sm leading-7 text-[#66645F]">
              Compare category-based product profiles using cosine similarity
              to rank related items.
            </p>
          </article>

          <article className="rounded-xl border border-[#191919]/15 bg-white/50 p-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#D94B36]">
              Cold-start fallback
            </p>
            <h3 className="mt-4 text-xl font-semibold">
              Use popular products
            </h3>
            <p className="mt-3 text-sm leading-7 text-[#66645F]">
              Fall back to popular products when a product-specific
              similarity recommendation is unavailable.
            </p>
          </article>
        </div>

        <p className="mt-7 text-xs leading-6 text-[#77736B]">
          The available implementation uses category-based content similarity.
          It does not establish a deployed recommendation service, measured
          conversion uplift or a validated collaborative-filtering model.
        </p>
      </section>

      {/* BUSINESS APPLICATION */}
      <section className="bg-[#F0DDD5] px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A83D2D]">
            07 / From analysis to action
          </p>

          <h2 className="mt-5 max-w-3xl font-serif text-4xl leading-tight md:text-5xl">
            Turning customer intelligence into personalisation opportunities.
          </h2>

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {recommendations.map((item, index) => (
              <article
                key={item.title}
                className="rounded-xl border border-[#191919]/15 bg-[#F8EEE9] p-7"
              >
                <p className="text-xs font-semibold tracking-widest text-[#A83D2D]">
                  OPPORTUNITY 0{index + 1}
                </p>
                <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#66645F]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          <p className="mt-8 text-xs leading-6 text-[#765E55]">
            These are proposed applications of the analysis, not measured
            business outcomes from a live e-commerce deployment.
          </p>
        </div>
      </section>

      {/* LEARNINGS */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D94B36]">
          08 / What I learned
        </p>

        <h2 className="mt-6 max-w-4xl font-serif text-4xl leading-tight md:text-6xl">
          Personalisation starts with understanding customers, not just
          recommending products.
        </h2>

        <p className="mt-8 max-w-2xl text-base leading-8 text-[#66645F]">
          This project strengthened my understanding of customer
          segmentation, feature engineering, recommendation approaches and
          the importance of validating analytical assumptions before turning
          model output into product decisions.
        </p>
      </section>

      {/* FOOTER */}
      <footer className="mx-auto flex max-w-6xl flex-col gap-6 border-t border-[#191919]/15 px-6 py-12 sm:flex-row sm:items-center sm:justify-between">
        <a href="/" className="text-sm text-[#66645F] hover:text-[#D94B36]">
          ← Return to all projects
        </a>
        <a
          href="/"
          className="text-sm font-semibold hover:text-[#D94B36]"
        >
          Back to homepage ↑
        </a>
      </footer>
    </main>
  );
}
