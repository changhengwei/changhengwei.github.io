/* events.js
   Talks, visits and hackathons. The hero count comes from this array's
   length. To add one, copy the template at the bottom in with a new id.
   images: photo paths in bento slot order. The detail page places them
           in that order, so check the .bento rules in style.css.
   reflection: paragraphs for the Reflection article on the detail page.
   poster / video: still in the data, but the detail page uses cover
           for the hero image and does not show a video. */
window.EVENTS = [
  {
    id: "creative-thinking",
    title: "Creative Thinking",
    type: "Industrial Talk",
    date: "3 November 2026",
    time: "10.00 AM – 6.00 PM",
    location: "N28 Faculty of Computing, UTM Skudai",
    presenter: "Dr. Zahari Othman",
    presenterRole: "Director, Center for Teaching Thinking & Innovation (CenT-TI)",

    cover: "assets/img/events/creative-thinking-poster.webp",
    poster: "assets/img/events/creative-thinking-poster.webp",

    /* Shown on the homepage card. */
    summary: "Thinking about your own thinking changes how you build. Dr. Zahari Othman walks through metacognition, Polya's problem solving model and creative thinking, then shows them at work on cloud architecture and data pipelines.",

    /* Shown on the detail page. */
    description: "An industrial talk at UTM Skudai on what metacognition is, the types of thinking, Polya's problem solving model and a ladder of metacognition. Dr. Zahari argues we should design systems this way, not only study them this way.",

    /* The event page's Reflection section. Five paragraphs, in order. */
    reflection: [
      "Attending the industrial talk by Dr. Zahari Othman on metacognitive and creative thinking provided valuable insights into structured problem-solving and self-regulated cognitive strategies. I synthesised these principles into an academic report to demonstrate how metacognitive monitoring and creative thinking apply directly to Cloud Computing and Data Engineering.",
      "Throughout this task, I applied the concept of higher-order thinking, specifically using inductive reasoning to identify patterns across raw datasets and metacognitive self-evaluations to refine my analytical workflows.",
      "The primary challenge was bridging high-level, abstract cognitive theories with technical computing paradigms. I resolved this by mapping lateral thinking to scalable cloud architecture design (such as migrating rigid, always-on EC2 setups to event-driven, cost-effective AWS Lambda serverless models) and data pipeline fault-tolerance.",
      "This experience demonstrates Course Learning Outcomes (CLOs) centered on critical inquiry, creative problem-solving, and the practical evaluation of emerging technologies.",
      "Moving forward, I aim to investigate automated data quality validation frameworks and conduct real-time metacognitive self-audits during complex pipeline debugging to continuously optimize performance."
    ],

    /* Bento slot order: 01 is the big 2x2, 03 is the wide 2x1. */
    images: [
      "assets/img/events/creative-thinking-01.webp",
      "assets/img/events/creative-thinking-02.webp",
      "assets/img/events/creative-thinking-04.webp",
      "assets/img/events/creative-thinking-03.webp"
    ],

    /* Alt text, in the same order as images. */
    imageAlts: [
      "Dr. Zahari Othman presenting beside the projected Creative Thinking slide, seen from the audience",
      "Handwritten notes taken during the talk, listing the types of thinking and what metacognition means",
      "Dr. Zahari Othman speaking into a handheld microphone in front of the whiteboard",
      "The whiteboard covered in equations and notes on critical, creative and metacognitive thinking"
    ],

    /* The detail page does not render these video fields. */
    video: "",
    videoNote: "Video link coming soon"
  },
  {
    id: "ortech-case-study",
    title: "Case Study: ORTECH",
    type: "Industrial Talk",
    date: "Tuesday, 24 November 2026",
    time: "10.15 am",
    location: "DK7, Block N24",
    presenter: "Muhammad Haziq",
    presenterRole: "Manager, Analytics Engineering, ORTECH",

    cover: "assets/img/events/ortech-poster.webp",
    poster: "assets/img/events/ortech-poster.webp",

    /* Shown on the homepage card. */
    summary: "Analytics engineering sits between raw platform data and the numbers a business trusts. Muhammad Haziq from ORTECH walks through a case study on data lakehouses, metric drift and the checks that keep dashboards honest.",

    /* Shown on the detail page. */
    description: "An industrial talk at UTM Skudai on how ORTECH turns raw platform data into reporting that teams can rely on. Muhammad Haziq looks at analytics engineering in practice: transformation workflows, version control and automated testing before data reaches a dashboard.",

    /* Five paragraphs, copied from the reflection write-up. */
    reflection: [
      "Attending the industrial talk by Muhammad Haziq, Manager of Analytics Engineering at ORTECH, provided valuable real-world insights into bridging raw data platform engineering with downstream business intelligence and enterprise governance. I synthesised these industry practices into a structured analysis to evaluate how analytics engineering principles apply to modern data lakehouses, metric standardization, and institutional data reliability.",
      "Throughout this learning activity, I applied key data engineering concepts, specifically examining how software engineering disciplines—such as version control, modular modeling, automated testing, and CI/CD pipelines—are integrated into analytical transformation layers to eliminate metric drift and manual spreadsheet dependency.",
      "The primary challenge was translating abstract business logic into deterministic, audit-ready data models while maintaining pipeline performance across evolving source systems. I addressed this by evaluating ORTECH’s case study approach, which leverages controlled transformation workflows, starburst query execution, and automated testing to ensure data quality before consumption by BI dashboards or machine learning models.",
      "This experience directly demonstrates Course Learning Outcomes (CLOs) focused on evaluating enterprise analytics architectures, mastering robust data transformation practices, and applying data governance standards to real-world industrial scenarios.",
      "Moving forward, I aim to investigate advanced dbt transformation workflows, automated data lineage tracking tools, and continuous integration practices to build resilient, decision-ready data infrastructure in my future projects."
    ],

    /* Four photos from the talk, in bento slot order. The first is the big
       2x2 slot; the last is the wide one. Left/top crops keep slide text. */
    images: [
      "assets/img/events/ortech-01.webp",
      "assets/img/events/ortech-02.webp",
      "assets/img/events/ortech-03.webp",
      "assets/img/events/ortech-04.webp"
    ],
    imageAlts: [
      "Laptop screen showing the ORTECH slide: one project, eight major stages",
      "ORTECH slide: from business problems to data solutions",
      "ORTECH slide: Project RETAIL360, from manual reporting to better decisions",
      "ORTECH planning slide: 12 weeks, one solution, your execution plan"
    ],
    imagePositions: [
      "center center",
      "left center",
      "left center",
      "center 12%"
    ],
    bentoEmpty: false,

    video: "",
    videoNote: "Video link coming soon"
  }

  /* Template: copy this into the array and fill it in:
  {
    id: "my-event",
    title: "My Event",
    type: "Industrial Talk",
    date: "3 November 2026",
    time: "10.00 AM – 6.00 PM",
    location: "Venue, UTM Skudai",
    presenter: "Speaker Name",
    presenterRole: "Title, Organisation",
    cover: "assets/img/events/my-event.svg",
    poster: "assets/img/events/my-event.svg",
    summary: "Short text shown on the card.",
    description: "Longer text shown on the detail page.",
    images: [
      "assets/img/events/my-event-1.svg",
      "assets/img/events/my-event-2.svg"
    ],
    imageAlts: [
      "First photo description",
      "Second photo description"
    ],
    video: "assets/videos/my-event.mp4",   // "" if none yet
    videoNote: "Video link coming soon",
    reflection: [
      "First paragraph.",
      "Second Paragraph."
    ]
  }
  */
];
