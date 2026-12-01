export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "image"; src: string; alt: string; caption: string; position?: string }
  | { type: "quote"; text: string; author?: string }
  | { type: "diagram"; title: string; steps: string[] }
  | { type: "table"; headers: string[]; rows: string[][] };

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
  cover: string;
  coverAlt: string;
  blocks: ArticleBlock[];
};

// Add future posts as objects in this array. Keep each post's images in its own public/article folder.
export const articles: Article[] = [
  {
    slug: "my-thesis-context-aware-function-level-tracing",
    title: "Inside the Service: My Thesis on Function-Level Tracing",
    excerpt:
      "I built an asynchronous tracing mechanism to make function execution inside microservices easier to observe, then studied its performance and reliability trade-offs.",
    date: "2026-11-18",
    readTime: "6 min read",
    category: "Thesis & Research",
    tags: ["thesis", "microservices", "observability", "distributed systems"],
    cover: "/article/%5B1%5D_Thesis%20article/IMG-20261118-WA0012.jpg",
    coverAlt: "Wibi presenting the proposed tracing architecture during his thesis defense",
    blocks: [
      {
        type: "paragraph",
        text: "Distributed tracing can show how a request travels between microservices. But once a request reaches a service, its internal journey through handlers, services, and repositories can still be difficult to see. My undergraduate thesis explores how to capture that function-level path while keeping tracing work away from the main request flow as much as possible.",
      },
      { type: "heading", text: "The question behind the work" },
      {
        type: "paragraph",
        text: "More detailed instrumentation can reveal more of an application's behavior, but it can also add processing overhead and produce a large volume of trace events. I wanted to explore a practical balance: record the relationships between important function calls, preserve the context of each request, and process the captured events asynchronously.",
      },
      {
        type: "image",
        src: "/article/%5B1%5D_Thesis%20article/IMG-20261118-WA0011.jpg",
        alt: "Wibi explaining the proposed asynchronous tracing architecture during his thesis defense",
        caption: "Presenting the proposed architecture: lightweight capture on the request path, with persistence, transmission, and reconstruction handled asynchronously.",
      },
      { type: "heading", text: "How the proposed tracing flow works" },
      {
        type: "paragraph",
        text: "The mechanism uses wrapper-based instrumentation at the handler, service, and repository layers. Context propagation connects function calls that belong to the same request. Each execution is recorded as an ExecutionRecord, then passed through a lightweight capture step into a local buffer. An asynchronous pipeline handles the heavier work: queueing, write-ahead logging (WAL), event transmission, reconstruction, and export to observability tools such as OpenTelemetry or Jaeger.",
      },
      {
        type: "diagram",
        title: "A simplified view of the proposed pipeline",
        steps: ["Wrapped function calls", "Context-aware capture", "Queue + WAL", "Reconstruct call graph", "Export traces"],
      },
      {
        type: "paragraph",
        text: "The design separates capturing execution details from processing and exporting them. This keeps the request path focused on lightweight capture, while durability and reconstruction happen in the background. The separation is useful, but it also means the queue and its downstream workers need careful capacity management.",
      },
      { type: "heading", text: "What I evaluated" },
      {
        type: "paragraph",
        text: "I compared three configurations in a container-based microservices environment: a baseline without tracing, conventional OpenTelemetry tracing, and the proposed durable mechanism. The evaluation covered primary performance workloads, saturation, and fault-and-recovery scenarios. The results describe this experimental setup; they should not be read as a guarantee of behavior in every production environment.",
      },
      {
        type: "table",
        headers: ["Measure", "Result for the proposed mechanism"],
        rows: [
          ["Request latency", "2.01–4.63% lower than conventional OpenTelemetry in the primary tests"],
          ["CPU usage", "Higher than the comparison configurations across all tested workloads"],
          ["Memory usage", "Higher in four of the five tested workloads"],
          ["Reconstruction success", "100% in the primary tests; 25.662% and 21.377% in the two saturation tests"],
          ["Delivery retention", "100% in each of the three fault scenarios"],
        ],
      },
      {
        type: "quote",
        text: "Better visibility is useful only when we understand the cost of collecting it.",
      },
      { type: "heading", text: "What the results taught me" },
      {
        type: "paragraph",
        text: "The results show a trade-off rather than a universal win. In the primary tests, the proposed mechanism recorded lower request latency than conventional OpenTelemetry, while using more CPU across all workloads and more memory in most of them. Reconstruction was complete under the primary load, but fell sharply under saturation. At the same time, delivery retention remained complete across the tested fault scenarios. Together, these results point to queue management and resource efficiency as important areas for improvement.",
      },
      {
        type: "paragraph",
        text: "This thesis gave me a chance to work across system design, instrumentation, asynchronous processing, and experimental evaluation. It also reminded me to report both what a design makes possible and where its limits appear. The next step is to improve how the system behaves under heavy load and to evaluate it across a broader range of workloads.",
      },
    ],
  },
  {
    slug: "backend-internship-tokopedia-digital-products",
    title: "Building Better Backend Experiences at Tokopedia",
    excerpt:
      "A look back at my backend engineering internship in Tokopedia's ByteDance environment: improving observability, contributing to search reliability, and learning alongside a thoughtful team.",
    date: "2026-05-29",
    readTime: "6 min read",
    category: "Internship",
    tags: ["internship", "backend engineering", "observability", "search", "teamwork"],
    cover: "/article/%5B2%5D_Internship%20experience/with%20all%20teammates.jpg",
    coverAlt: "Wibi with teammates from the Digital Disco Perso team",
    blocks: [
      {
        type: "paragraph",
        text: "My backend engineering internship at Tokopedia, in a ByteDance environment, was one of those experiences that combined meaningful technical work with people I am grateful to have met. I joined the Digital Products area and got to contribute to projects that helped me see how backend services support products at scale.",
      },
      {
        type: "heading",
        text: "Making services easier to observe",
      },
      {
        type: "paragraph",
        text: "One memorable contribution was adding tracing to several Digital Products services. It was a practical way to improve visibility into what happens across service boundaries and gave me hands-on experience thinking about observability as part of backend development, not something to add only after a problem appears.",
      },
      {
        type: "diagram",
        title: "The observability goal behind the tracing work",
        steps: ["Digital Products services", "Add tracing", "Follow request paths", "Understand service behavior"],
      },
      {
        type: "heading",
        text: "Contributing to a more reliable search experience",
      },
      {
        type: "paragraph",
        text: "I also got involved in a project to upgrade the search feature in Digital Products. The work included collaborating with internal services, with the goal of making the experience more reliable. I enjoyed seeing how a product-facing feature depends on thoughtful coordination between backend components and the teams responsible for them.",
      },
      {
        type: "image",
        src: "/article/%5B2%5D_Internship%20experience/with%20all%20my%20intern%20friends%20from%20batch%202.jpg",
        alt: "Wibi with fellow interns from batch 2",
        caption: "A favorite memory with my fellow interns from batch 2.",
      },
      {
        type: "heading",
        text: "More projects, more perspectives",
      },
      {
        type: "paragraph",
        text: "Beyond those two projects, I had the chance to take part in several others. Each one introduced a different problem and a different way of working with the services around a product. Together, they helped me grow more comfortable contributing to an existing system, learning from its context, and working with people across the team.",
      },
      {
        type: "table",
        headers: ["Experience", "What I took away"],
        rows: [
          ["Tracing across several services", "A clearer view of observability in backend systems"],
          ["Search feature upgrade", "The value of reliable collaboration with internal services"],
          ["Other team projects", "How to learn a system and contribute as part of a team"],
        ],
      },
      {
        type: "heading",
        text: "The people who made it memorable",
      },
      {
        type: "paragraph",
        text: "I worked with the Digital Disco Perso team, with Mas Ivan as my leader and Mas Erik as my engineering manager. I am thankful for their guidance, the trust they gave me, and the chance to learn from how the team approached its work.",
      },
      {
        type: "image",
        src: "/article/%5B2%5D_Internship%20experience/with%20mas%20ivan.jpg",
        alt: "Wibi with Mas Ivan",
        caption: "A photo with Mas Ivan, my team leader.",
        position: "center 15%",
      },
      {
        type: "image",
        src: "/article/%5B2%5D_Internship%20experience/with%20mas%20erik.jpg",
        alt: "Wibi with Mas Erik",
        caption: "A photo with Mas Erik, my engineering manager.",
        position: "center 15%",
      },
      {
        type: "quote",
        text: "The projects taught me a lot about backend engineering; the people made the experience something I will remember.",
      },
      {
        type: "paragraph",
        text: "I am also grateful I got to know all my teammates and my fellow interns. From sharing ideas to the everyday moments between tasks, they made the internship feel welcoming and collaborative. I left with a new technical perspective, good memories, and a lot of appreciation for the people I got to work with.",
      },
      {
        type: "image",
        src: "/article/%5B2%5D_Internship%20experience/gift%20from%20company.jpg",
        alt: "A collection of gifts from the company",
        caption: "A thoughtful keepsake from the internship experience.",
      },
    ],
  },
];
