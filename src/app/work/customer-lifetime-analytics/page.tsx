
const contractData = [
  { label: "Month-to-month", value: 36.5, color: "#D94B36" },
  { label: "One-year", value: 18.2, color: "#B7A18C" },
  { label: "Two-year", value: 7.4, color: "#8D9B83" },
];

const tenureData = [
  { label: "0–12 months", value: 31.4 },
  { label: "13–24 months", value: 26.8 },
  { label: "25–36 months", value: 22.1 },
  { label: "37–48 months", value: 18.6 },
  { label: "49–72 months", value: 15.2 },
];

const drivers = [
  { label: "Total Charges", value: 19 },
  { label: "Monthly Charges", value: 16 },
  { label: "Tenure", value: 15 },
  { label: "Contract Type", value: 12 },
  { label: "Support Calls", value: 9 },
  { label: "Internet Service", value: 7 },
];

const recommendations = [
  {
    number: "01",
    title: "Prioritise month-to-month customers",
    description:
      "This segment had the highest observed churn rate at 36.5%, making it a priority for targeted retention outreach.",
  },
  {
    number: "02",
    title: "Front-load onboarding support",
    description:
      "Churn risk was highest during the first 12 months. Proactive check-ins during this period could help address early customer friction.",
  },
  {
    number: "03",
    title: "Flag high support-call volume",
    description:
      "Customers with five or more support calls were identified as an early-warning segment for additional retention attention.",
  },
  {
    number: "04",
    title: "Explore contract upgrades",
    description:
      "Longer-term contracts were associated with lower churn. Retention teams could test relevant upgrade incentives.",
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

function BarChart({
  data,
  max,
}: {
  data: { label: string; value: number; color?: string }[];
  max: number;
}) {
  return (
    <div className="space-y-6">
      {data.map((item) => (
        <div key={item.label}>
          <div className="mb-2 flex items-center justify-between gap-4 text-sm">
            <span className="font-medium">{item.label}</span>
            <span className="tabular-nums text-[#66645F]">
              {item.value}%
            </span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-[#E4E0D7]">
            <div
              className="h-full rounded-full"
              style={{
                width: `${(item.value / max) * 100}%`,
                backgroundColor: item.color || "#D94B36",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function CustomerLifetimeAnalytics() {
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
          Case study 04 / Academic project · Predictive analytics
        </p>

        <h1 className="max-w-4xl font-serif text-5xl leading-[1.08] tracking-tight md:text-7xl">
          Customer Churn Prediction & Retention Intelligence
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-8 text-[#66645F]">
          Using machine learning to identify subscribers at risk of leaving,
          understand the factors behind churn and translate model findings
          into actionable retention strategies.
        </p>

        <div className="mt-14 grid gap-8 border-y border-[#191919]/15 py-7 sm:grid-cols-3">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#77736B]">
              Project
            </p>
            <p className="mt-2 font-medium">Customer Churn Prediction</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-[#77736B]">
              Approach
            </p>
            <p className="mt-2 font-medium">Predictive modelling</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-[#77736B]">
              Tools
            </p>
            <p className="mt-2 font-medium">
              Python · Scikit-learn · Plotly
            </p>
          </div>
        </div>

        <div className="mt-5 inline-flex rounded-full border border-[#191919]/15 px-4 py-2 text-xs text-[#66645F]">
          Academic project · Synthetic dataset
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
              Losing a customer costs more than understanding why they leave.
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-[#454841]">
            <p>
              Customer churn can be difficult to anticipate. By the time a
              subscriber cancels, the opportunity to intervene may already
              have passed.
            </p>
            <p>
              The project focused on identifying customers with a higher
              likelihood of churn, understanding the factors associated with
              that risk and translating the findings into targeted retention
              recommendations.
            </p>
            <p className="font-medium text-[#191919]">
              The objective was to move from simply measuring churn to
              identifying where retention teams should focus their attention.
            </p>
          </div>
        </div>
      </section>

      {/* KEY METRICS */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D94B36]">
          02 / Dataset overview
        </p>

        <h2 className="mt-5 max-w-3xl font-serif text-4xl leading-tight md:text-5xl">
          10,000 customers. One in four had churned.
        </h2>

        <div className="mt-14 grid gap-10 border-y border-[#191919]/15 py-10 sm:grid-cols-3">
          <Metric value="10,000" label="Customer records analysed" />
          <Metric value="24.9%" label="Overall churn rate" />
          <Metric value="18" label="Demographic, account, service and billing fields" />
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-[#191919]/15 bg-white/50 p-7">
            <h3 className="text-lg font-semibold">Dataset characteristics</h3>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-[#66645F]">
              <li>• 10,000 customer records</li>
              <li>• 18 customer attributes</li>
              <li>• No missing values reported</li>
              <li>• Synthetic dataset with realistic churn patterns</li>
            </ul>
          </div>

          <div className="rounded-xl border border-[#191919]/15 bg-white/50 p-7">
            <h3 className="text-lg font-semibold">Project pipeline</h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {[
                "EDA",
                "Feature engineering",
                "Model training",
                "Evaluation",
                "Business recommendations",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#191919]/15 px-3 py-2 text-xs"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTRACT FINDING */}
      <section className="bg-[#191919] px-6 py-24 text-[#F4F1E9]">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E78A76]">
              03 / Finding 01
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
              Contract type was the strongest churn signal in the segment
              analysis.
            </h2>
            <p className="mt-6 leading-8 text-white/65">
              Month-to-month customers showed substantially higher churn
              than customers on longer-term contracts. This pointed towards
              contract structure as an important area for retention analysis.
            </p>
          </div>

          <div className="rounded-xl bg-[#F4F1E9] p-7 text-[#191919] sm:p-9">
            <h3 className="mb-8 text-lg font-semibold">
              Churn rate by contract type
            </h3>
            <BarChart data={contractData} max={40} />
            <p className="mt-8 border-t border-[#191919]/15 pt-5 text-xs leading-6 text-[#77736B]">
              Observed churn rates in the synthetic dataset. Month-to-month
              churn was approximately five times the two-year contract rate.
            </p>
          </div>
        </div>
      </section>

      {/* TENURE FINDING */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D94B36]">
              04 / Finding 02
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
              Churn risk was highest during the first year.
            </h2>
            <p className="mt-6 leading-8 text-[#66645F]">
              The tenure analysis showed a gradual decline in churn as
              customers stayed longer. The first 12 months emerged as an
              important window for onboarding and proactive customer support.
            </p>
          </div>

          <div className="rounded-xl border border-[#191919]/15 bg-white/50 p-7 sm:p-9">
            <h3 className="mb-8 text-lg font-semibold">
              Churn rate by customer tenure
            </h3>
            <BarChart data={tenureData} max={35} />
            <p className="mt-8 border-t border-[#191919]/15 pt-5 text-xs leading-6 text-[#77736B]">
              The figures represent observed churn rates across tenure
              segments in the project dataset.
            </p>
          </div>
        </div>
      </section>

      {/* MODEL COMPARISON */}
      <section className="bg-[#DCE3D5] px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D94B36]">
            05 / Model development
          </p>

          <h2 className="mt-5 max-w-3xl font-serif text-4xl leading-tight md:text-5xl">
            Two models. One benchmark. A focus on interpretability.
          </h2>

          <p className="mt-6 max-w-2xl leading-8 text-[#454841]">
            Features were encoded and scaled before an 80/20 train-test split.
            Logistic Regression and Random Forest were evaluated on held-out
            data using AUC-ROC to assess their ability to rank customers by
            churn risk.
          </p>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-[#191919]/15 bg-white/60 p-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#D94B36]">
                Model 01
              </p>
              <h3 className="mt-4 text-2xl font-serif">
                Logistic Regression
              </h3>
              <p className="mt-6 font-serif text-6xl text-[#D94B36]">
                0.73
              </p>
              <p className="mt-2 text-xs uppercase tracking-widest text-[#77736B]">
                AUC-ROC
              </p>
              <p className="mt-6 text-sm leading-7 text-[#66645F]">
                Best overall AUC-ROC in the comparison, with interpretable
                coefficients and a strong baseline for churn prediction.
              </p>
            </div>

            <div className="rounded-xl border border-[#191919]/15 bg-white/60 p-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#D94B36]">
                Model 02
              </p>
              <h3 className="mt-4 text-2xl font-serif">Random Forest</h3>
              <p className="mt-6 font-serif text-6xl text-[#191919]">
                0.72
              </p>
              <p className="mt-2 text-xs uppercase tracking-widest text-[#77736B]">
                AUC-ROC
              </p>
              <p className="mt-6 text-sm leading-7 text-[#66645F]">
                Achieved near-identical performance and was used to rank
                feature importance and understand the relative contribution
                of different churn signals.
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-xl border border-[#191919]/15 bg-[#F4F1E9] p-7">
            <h3 className="font-semibold">Evaluation consideration</h3>
            <p className="mt-3 text-sm leading-7 text-[#66645F]">
              The project prioritised false negatives as a costly error because
              missed churners would not enter the retention team's intervention
              list. The report describes the confusion-matrix review, but does
              not provide a complete set of confusion-matrix values.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURE IMPORTANCE */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D94B36]">
              06 / Finding 03
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
              Billing and tenure dominated the feature importance ranking.
            </h2>
            <p className="mt-6 leading-8 text-[#66645F]">
              The Random Forest feature importance analysis placed total
              charges, monthly charges and customer tenure among the leading
              churn-related features.
            </p>
          </div>

          <div className="rounded-xl border border-[#191919]/15 bg-white/50 p-7 sm:p-9">
            <h3 className="mb-8 text-lg font-semibold">
              Random Forest feature importance
            </h3>
            <BarChart data={drivers} max={20} />
            <p className="mt-8 border-t border-[#191919]/15 pt-5 text-xs leading-6 text-[#77736B]">
              Reported feature importance percentages. These indicate
              model-relative importance, not causal effects on churn.
            </p>
          </div>
        </div>
      </section>

      {/* RECOMMENDATIONS */}
      <section className="bg-[#F0DDD5] px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A83D2D]">
            07 / From model to action
          </p>

          <h2 className="mt-5 max-w-3xl font-serif text-4xl leading-tight md:text-5xl">
            Four moves for a retention team.
          </h2>

          <p className="mt-6 max-w-2xl leading-8 text-[#51423E]">
            The analysis was translated into practical recommendations that
            could guide customer outreach and retention experiments.
          </p>

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {recommendations.map((item) => (
              <article
                key={item.number}
                className="rounded-xl border border-[#191919]/15 bg-[#F8EEE9] p-7"
              >
                <p className="text-xs font-semibold tracking-widest text-[#A83D2D]">
                  RECOMMENDATION {item.number}
                </p>
                <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#66645F]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          <p className="mt-8 text-xs leading-6 text-[#765E55]">
            These are proposed retention actions based on observed associations
            in the dataset. Their actual business impact would need to be
            evaluated through controlled experiments.
          </p>
        </div>
      </section>

      {/* LEARNINGS */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D94B36]">
          08 / What I learned
        </p>

        <h2 className="mt-6 max-w-4xl font-serif text-4xl leading-tight md:text-6xl">
          A useful prediction is only the beginning. The real value comes from
          deciding what to do with it.
        </h2>

        <p className="mt-8 max-w-2xl text-base leading-8 text-[#66645F]">
          This project strengthened my understanding of predictive modelling,
          model evaluation, customer segmentation and translating analytical
          findings into actionable business recommendations.
        </p>
      </section>

      {/* FOOTER */}
      <footer className="mx-auto flex max-w-6xl flex-col gap-6 border-t border-[#191919]/15 px-6 py-12 sm:flex-row sm:items-center sm:justify-between">
        <a href="/" className="text-sm text-[#66645F] hover:text-[#D94B36]">
          ← Return to all projects
        </a>
        <a
          href="/work/ecommerce-personalisation"
          className="text-sm font-semibold hover:text-[#D94B36]"
        >
          Next case study: E-commerce Personalisation →
        </a>
      </footer>
    </main>
  );
}
