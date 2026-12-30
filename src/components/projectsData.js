export const projectsData = [
  {
    title: "Retail Demand Planning",
    group: "Analytics Engineering",
    featured: true,
    description:
      "I modeled retail transactions in dbt so analysts can trace Power BI metrics back to the underlying sales records.",
    question:
      "How can planners tell which products account for a spike in transactions?",
    analysis:
      "I linked sales to product and date dimensions in DuckDB, added dbt tests and documented the model lineage. The dashboard shows daily trends and top products. Transaction counts alone can’t reveal unmet demand.",
    tech: ["dbt Core", "SQL", "DuckDB", "Power BI"],
    links: {
      github: "https://github.com/nachospreafico/demand-planning-dbt",
    },
  },
  {
    title: "Instant Booking A/B Test",
    group: "Product Analytics",
    featured: true,
    description:
      "Booking conversion rose from 7.15% to 8.22% in this marketplace experiment. I recommended launching the feature and monitoring cancellations.",
    question:
      "Would removing the messaging step help customers book without concentrating demand among top providers?",
    analysis:
      "The estimated lift was 1.07 percentage points (95% CI 0.47 to 1.67). The top 10% of providers’ share fell from 28.68% to 27.32%, while cancellations edged up from 0.65% to 0.71%.",
    tech: ["Python", "statsmodels", "Jupyter"],
    links: {
      github:
        "https://github.com/nachospreafico/instant-booking-ab-test-marketplace",
    },
  },
  {
    title: "Clinical Trial Data Quality",
    group: "Analytics Engineering",
    featured: true,
    description:
      "I built a review queue that explains potential data issues across 100 public lung cancer study records from ClinicalTrials.gov.",
    question: "Which study records should a reviewer investigate first?",
    analysis:
      "I checked for duplicate study IDs, missing fields and inconsistent dates using Python and SQL. Rules account for study characteristics, so each flag is a prompt for review, not a confirmed error.",
    tech: ["Python", "SQL", "DuckDB", "pytest"],
    links: {
      github: "https://github.com/nachospreafico/clinical-trial-data-quality",
    },
  },
  {
    title: "Fintech Revenue & Engagement",
    group: "Business Intelligence",
    featured: true,
    description:
      "I built a Power BI dashboard that separates growth in active users from changes in transaction frequency and revenue per user.",
    question:
      "Is revenue growing because more people use the product or because each user spends more?",
    analysis:
      "I used SQL Server views to combine synthetic transaction and subscription data. The dashboard lets viewers drill from quarter to month and compare fee income with subscription revenue.",
    tech: ["SQL Server", "Power BI"],
    links: {
      github: "https://github.com/nachospreafico/fintech-product-analytics",
    },
  },
  {
    title: "Supply Delay Alerts",
    group: "Automation",
    featured: false,
    description:
      "I built a Python workflow that validates 75,000 synthetic orders and produces a follow-up list of overdue deliveries.",
    question: "Which open orders were overdue on the reporting date?",
    analysis:
      "The workflow checks 17 required columns, rejects duplicate order IDs and uses each record’s snapshot date. Rerunning the same input later keeps the reporting date consistent.",
    tech: ["Python", "pandas", "pytest"],
    links: {
      github: "https://github.com/nachospreafico/supply-delay-alerts",
    },
  },
  {
    title: "E-commerce Revenue Pipeline",
    group: "Analytics Engineering",
    featured: false,
    description:
      "I built a Python pipeline that cleans order, customer and product files and feeds monthly and category revenue into Power BI.",
    question: "How can a team reproduce revenue reports from raw CSV files?",
    analysis:
      "Separate modules handle ingestion, validation and transformation. A shared fact table supplies both monthly and category totals.",
    tech: ["Python", "Power BI"],
    links: {
      github: "https://github.com/nachospreafico/ecommerce-revenue-pipeline",
    },
  },
  {
    title: "Airline Passenger Satisfaction",
    group: "Machine Learning",
    featured: false,
    description:
      "CatBoost scored 0.95777 ROC-AUC on the public Kaggle leaderboard in my comparison of three classifiers.",
    question: "How much does a more complex model improve prediction?",
    analysis:
      "Histogram gradient boosting scored 0.95696 on the same leaderboard. The small gap makes training and maintenance costs worth considering before choosing CatBoost.",
    tech: ["Python", "scikit-learn", "CatBoost"],
    links: {
      github: "https://github.com/nachospreafico/airline-satisfaction",
    },
  },
  {
    title: "Stroke Risk Classification",
    group: "Machine Learning",
    featured: false,
    description:
      "I tested how the choice of a classification threshold changes when missed cases carry a higher cost than false alarms.",
    question:
      "How sensitive is the threshold to assumptions about error costs?",
    analysis:
      "I compared false-negative to false-positive cost ratios of 2:1, 5:1 and 10:1. This modeling exercise uses hypothetical costs and has no clinical validation.",
    tech: ["Python", "scikit-learn"],
    links: {
      github: "https://github.com/nachospreafico/stroke-risk-prediction",
    },
  },
  {
    title: "Telecom Customer Churn",
    group: "Machine Learning",
    featured: false,
    description:
      "I used contract terms, customer characteristics and service usage to predict churn and explore which features mattered most.",
    question: "How should a retention team interpret a churn score?",
    analysis:
      "I compared model errors using confusion matrices and ROC curves. Feature importance can point to patterns worth investigating, but it can’t establish which intervention will retain a customer.",
    tech: ["Python", "scikit-learn", "XGBoost"],
    links: {
      github: "https://github.com/nachospreafico/customer-churn-prediction",
    },
  },
];

// Archived project drafts
// {
//   title: "Predicting Falcon 9 First-Stage Reusability",
//   description:
//     "Data-driven prediction of Falcon 9 first-stage reusability to support launch cost estimation and strategic decision-making.",
//   tech: ["Python", "Jupyter Notebooks", "Machine Learning"],
//   links: {
//     github:
//       "https://github.com/nachospreafico/spacex-falcon9-landing-prediction/",
//   },
//   featured: true,
//   group: "Data Science & Machine Learning",
// },

// {
//   title: "Fintech A/B Test",
//   description:
//     "End-to-end A/B testing project simulating a Revolut-style product experiment. Covers experiment design, hypothesis testing, confidence intervals, effect size, and business interpretation.",
//   tech: ["Python", "Jupyter", "A/B Testing"],
//   links: {
//     github: "https://github.com/nachospreafico/ab_first_topup",
//   },
//   featured: true,
//   group: "Data & Product Analytics",
// },

// {
//   title: "Fintech User Churn Analysis",
//   description:
//     "End-to-end churn analysis project for a subscription-based fintech platform, combining SQL, Python, statistical testing, and business-oriented analytics to identify behavioral drivers of high-value user churn.",
//   tech: ["SQL", "Python", "Power BI"],
//   links: {
//     github: "https://github.com/nachospreafico/fintech-user-churn-analysis",
//   },
//   featured: false,
//   group: "Data & Product Analytics",
// },
// {
//   title: "Supply-Constrained Demand Forecasting Engine",
//   description:
//     "End-to-end demand forecasting and supply constraint analytics project for a global FMCG environment.",
//   tech: ["SQL", "Python", "Machine Learning"],
//   links: {
//     github:
//       "https://github.com/nachospreafico/supply-constrained-demand-forecasting-engine",
//   },
//   featured: true,
//   group: "Data & Product Analytics",
//   underConstruction: false,
// },*/

// {
//   title: "Web Analytics A/B Test",
//   description:
//     "This project presents an end-to-end A/B testing analysis using Python, framed around a realistic web analytics use case.",
//   tech: ["Python", "Jupyter Notebooks"],
//   links: {
//     github: "https://github.com/nachospreafico/web-analytics-ab-test",
//   },
//   featured: false,
//   group: "Data & Product Analytics",
// },
// {
//   title: "SaaS Analytics Dashboard",
//   description:
//     "End-to-end analytics project using SQL Server and Power BI on a synthetic SaaS dataset. Includes SQL views, EDA, and a professional multi-page dashboard focused on product KPIs.",
//   tech: ["SQL", "Power BI", "Python"],
//   links: {
//     github:
//       "https://github.com/nachospreafico/saas-analytics-dashboard-powerbi-sql",
//   },
//   featured: false,
//   group: "Data & Product Analytics",
// },
// {
//   title: "NHS Waitlist Dashboard",
//   description:
//     "This project presents a multi-page interactive Power BI dashboard that analyzes patient waitlist data from the NHS (UK National Health Service) between January 2018 and March 2021.",
//   tech: ["Power BI", "MS Excel"],
//   links: {
//     github: "https://github.com/nachospreafico/nhs-dashboard",
//   },
//   featured: false,
//   group: "Data & Product Analytics",
// },
// {
//   title: "Superstore Sales Dashboard",
//   description:
//     "This is an interactive Power BI dashboard I built to analyze the well-known Superstore dataset.",
//   tech: ["Power BI", "MS Excel"],
//   links: {
//     github: "https://github.com/nachospreafico/superstore-dashboard",
//   },
//   featured: false,
//   group: "Data & Product Analytics",
// },
// {
//   title: "Product Engagement Intelligence Dashboard",
//   description:
//     "One-page Power BI dashboard analyzing user engagement and feature adoption using a synthetic event-level dataset (~90k events).",
//   tech: ["Power BI"],
//   links: {
//     github:
//       "https://github.com/nachospreafico/app-feature-adoption-dashboard",
//   },
//   featured: false,
//   group: "Data & Product Analytics",
// },

/*
  {
    title: "Streamlit KPI Dashboard",
    description:
      "A lightweight interactive dashboard built with Streamlit to visualize key business metrics — Revenue, Profit, and Conversion Rate — over time.",
    tech: ["Python"],
    links: {
      github: "https://github.com/nachospreafico/streamlit-kpi-dashboard",
    },
    featured: false,
  },
  {
    title: "Streamlit A/B Test Playground",
    description:
      "Interactive Streamlit app for simulating A/B tests, including conversion rates, lift, z-tests, and result interpretation.",
    tech: ["Python", "Statistics"],
    links: {
      github: "https://github.com/nachospreafico/ab-test-playground",
    },
    featured: false,
  }
  */
