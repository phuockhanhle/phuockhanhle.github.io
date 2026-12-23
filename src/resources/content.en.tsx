import { About, BackToTop, Blog, Gallery, Home, Newsletter, Person, Social, Work, Search, Footer } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Phuoc Khanh",
  lastName: "Le",
  name: "Phuoc Khanh Le",
  role: "Machine Learning Engineer",
  avatar: "/images/avatar.svg",
  email: "phuockhanhnk94@gmail.com",
  location: "Europe/Paris", // IANA time zone identifier
  languages: ["Vietnamese", "English", "French"],
  locale: "en",
};

// Strings of the parts added for this site (language switch, CV buttons)
const ui = {
  switchLanguage: "Français",
  switchLanguageAria: "Voir le site en français",
  downloadCv: "Download CV",
  caseStudy: "Read case study",
};

const newsletter: Newsletter = {
  display: false,
  title: <>Newsletter</>,
  description: <></>,
};

const backToTop: BackToTop = {
  label: "Back to top",
};

const search: Search = {
  label: "Search",
  sections: {
    pages: "Pages",
    actions: "Actions",
    links: "Links",
  },
  actions: {
    theme: "Switch light or dark theme",
    copyEmail: "Copy email address",
    emailCopied: "Email address copied.",
    rss: "RSS feed",
  },
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/phuockhanhle",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/phuoc-khanh-le",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const footer: Footer = {
  variant: "minimal",
  localTime: true,
  pages: { display: true, title: "Pages" },
  connect: { display: true, title: "Connect" },
  columns: [],
};

const home: Home = {
  path: "/",
  image: "/images/og/home.png",
  label: "Home",
  title: `${person.name} – Machine Learning Engineer`,
  description:
    "Machine learning engineer working on LLM agents, retrieval, model training and production deployment.",
  headline: <>I build LLM agents, and the retrieval, training and serving behind them</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Mira Companion</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Featured work
        </Text>
      </Row>
    ),
    href: "/work/agentic-llm-system",
  },
  subline: (
    <>
      I'm {person.firstName}, a machine learning engineer at{" "}
      <Text as="span" className="font-xl" weight="strong">
        Meltwater
      </Text>{" "}
      (formerly Linkfluence), where I write the agent harness and evaluation behind Mira
      Companion, the AI assistant in the Meltwater platform. Before that I trained
      transformers and vision models, and I still do.
    </>
  ),
  availability: "Open to new opportunities",
  ticker: [
    "LLM agents",
    "RAG & hybrid search",
    "LLM evaluation",
    "Knowledge distillation",
    "Computer vision",
    "MLOps",
  ],
  contact: {
    title: "Let's talk",
    description: "I'm open to machine learning engineering roles. The fastest way to reach me is email.",
    links: ["Email", "LinkedIn", "GitHub"],
  },
  galleryMarquee: {
    title: "Gallery",
    linkLabel: "All photos",
  },
  featuredPosts: {
    title: "Writing",
    linkLabel: "All posts",
  },
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `${person.name}, machine learning engineer: experience, education and skills`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "",
  },
  cv: [
    { label: "CV · LLM systems & deployment", href: "/cv/phuoc-khanh-le-llm-systems.pdf" },
    { label: "CV · Training, retrieval & MLOps", href: "/cv/phuoc-khanh-le-ml-retrieval.pdf" },
  ],
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        I'm a machine learning engineer who builds production LLM agents, RAG pipelines and
        evaluation frameworks, and deploys LLM and ML services with FastAPI, Docker, Kubernetes
        and CI/CD. My background is in model training: transformer fine-tuning, knowledge
        distillation and computer vision. I studied artificial intelligence and data science at
        the University of Technology of Compiègne.
      </>
    ),
  },
  work: {
    display: true,
    title: "Work experience",
    experiences: [
      {
        company: "Linkfluence / Meltwater",
        timeframe: "Nov 2022 – Present",
        role: "Machine Learning Engineer · mid-senior since 2025",
        achievements: [
          <>
            Wrote the agent harness and the evaluation framework of Mira Companion, the AI
            assistant built into the Meltwater platform.
          </>,
          <>
            Developed agentic LLM systems for social and news analysis, combining query
            understanding, retrieval, multi-step reasoning and structured tool execution.
          </>,
          <>
            Built the agent harness: filesystem-based context management, modular skills, dynamic
            instruction loading and structured tool orchestration.
          </>,
          <>
            Built hybrid retrieval combining dense retrieval, Elasticsearch BM25 search and Cohere
            reranking.
          </>,
          <>
            Built evaluation datasets and benchmarks for agents, combining deterministic evaluators
            and LLM-as-a-judge on tool execution, intermediate steps and final answers, with
            Langfuse for tracing and failure-mode analysis.
          </>,
          <>
            Served agent workflows with FastAPI, Pydantic and async Python; deployed LLM and ML
            services with Docker, Kubernetes (AKS) and GitHub Actions, and optimized their latency
            and scalability.
          </>,
          <>
            Trained an XLM-RoBERTa-base teacher for multilingual hierarchical text classification,
            then distilled it into a 6-layer student four times smaller, covering about 100
            languages, over several stages using logit and attention losses. Built the
            data-cleaning tools that made the training data usable.
          </>,
          <>
            Integrated BERT-based classification and clustering, OCR and logo recognition into
            production pipelines; built a small CLIP-based photo geolocation project.
          </>,
        ],
        images: [],
      },
      {
        company: "Sinequa",
        timeframe: "Feb 2022 – Jul 2022",
        role: "Data Scientist / Machine Learning Engineer Intern",
        achievements: [
          <>
            Fine-tuned a pretrained BERT model end to end for keyphrase extraction, and extended it
            to long documents with overlapping passages and document-level score aggregation.
          </>,
          <>
            Re-implemented BERT-JointKPE in PyTorch Lightning and reproduced the paper's results;
            training on four combined datasets and on full long documents raised F1 from 0.322 to
            0.375.
          </>,
          <>
            Swapped BERT for DistilBERT, cutting latency per document from 0.437 s to 0.276 s on
            CPU for a small loss in F1.
          </>,
          <>
            Converted PyTorch models to ONNX, optimized inference with ONNX Runtime and integrated
            the models into Sinequa's production environment: model manager, keyword extraction
            API, HTTP routes and an indexing command.
          </>,
        ],
        images: [],
      },
      {
        company: "KDE / digiKam",
        timeframe: "Summers 2021 & 2022",
        role: "Google Summer of Code contributor",
        achievements: [
          <>
            2021: rebuilt the classical detectors of digiKam's Image Quality Sorter (blur, noise,
            exposure, compression) in C++, made them multithreaded, and added camera focus-point
            support for Nikon, Canon, Sony and Panasonic.
          </>,
          <>
            2022: developed deep learning models for aesthetic image quality assessment and
            integrated them into the Image Quality Sorter of digiKam, KDE's open-source photo
            manager.
          </>,
          <>
            Reframed aesthetic scoring as three-class classification and built a combined training
            set (AVA, EVA, KonIQ-10k, SPAQ); the InceptionV3 model reached 83% accuracy on EVA
            against 39% for the existing distortion detectors, and ran faster.
          </>,
          <>
            Shipped it in C++ through OpenCV DNN: detector class, unit tests, settings UI and model
            caching.
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true,
    title: "Education",
    institutions: [
      {
        name: "University of Technology of Compiègne (UTC)",
        description: (
          <>
            Engineering degree (Master's level), 2017 – 2022. Specialization in artificial
            intelligence and data science. GPA 4.22/5.
          </>
        ),
      },
    ],
  },
  technical: {
    display: true,
    title: "Technical skills",
    skills: [
      {
        title: "LLMs & agents",
        description: <>Agent harnesses, tool calling, RAG, and evaluating all of it.</>,
        tags: [
          { name: "PydanticAI" },
          { name: "RAG" },
          { name: "Tool calling" },
          { name: "LLM-as-a-judge" },
          { name: "Langfuse" },
        ],
        images: [],
      },
      {
        title: "Retrieval",
        description: <>Lexical, dense and hybrid search with reranking.</>,
        tags: [
          { name: "Elasticsearch" },
          { name: "BM25" },
          { name: "Dense retrieval" },
          { name: "Cohere Rerank" },
        ],
        images: [],
      },
      {
        title: "Deep learning",
        description: <>Fine-tuning, distillation and vision models in PyTorch.</>,
        tags: [
          { name: "PyTorch" },
          { name: "Transformers" },
          { name: "Knowledge distillation" },
          { name: "CLIP" },
          { name: "CNNs" },
        ],
        images: [],
      },
      {
        title: "Deployment & MLOps",
        description: <>Taking models and agents to production and keeping them fast.</>,
        tags: [
          { name: "FastAPI" },
          { name: "Docker" },
          { name: "Kubernetes (AKS)" },
          { name: "GitHub Actions" },
          { name: "Terraform" },
          { name: "ONNX Runtime" },
          { name: "MLflow" },
          { name: "DVC" },
        ],
        images: [],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing",
  description: `Writing by ${person.name}`,
  mobileToc: {
    title: "On this page",
  },
  resumeReading: {
    prompt: "Pick up where you left off?",
    action: "Continue",
  },
  quoteShare: {
    toolbar: "Share quote",
    shareOn: (platform) => `Share quote on ${platform}`,
    copy: "Copy quote",
    copied: "Quote copied to clipboard",
    copyFailed: "Couldn't copy the quote",
    hint: "Quote selected. Press Tab to share it.",
  },
  tagFilter: {
    all: "All",
    label: "Filter posts by topic",
    results: (count, tag) => `${count} ${count === 1 ? "post" : "posts"} about ${tag}`,
  },
  postMeta: {
    updated: "Updated",
    readingTime: (minutes) => `${minutes} min read`,
  },
  viewCounts: {
    reads: (formatted, count) => `${formatted} ${count === 1 ? "read" : "reads"}`,
  },
  likes: {
    label: (count, kind) => `Like this ${kind}, ${count} ${count === 1 ? "like" : "likes"}`,
  },
  imageZoom: {
    open: (alt) => (alt ? `View larger: ${alt}` : "View image larger"),
  },
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Machine learning projects by ${person.name}`,
  relatedWriting: {
    title: "Related writing",
    fromProject: "From the project",
  },
  projectNavigation: {
    label: "More projects",
    previous: "Previous project",
    next: "Next project",
  },
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Gallery – ${person.name}`,
  description: `Photos by ${person.name}`,
  copyrightNotice: (year) => `© ${year} ${person.name}`,
  viewer: {
    display: true,
    deepLink: true,
    optimizeImages: false,
    labels: {
      dialog: "Photo viewer",
      open: (alt) => `View ${alt}`,
      close: "Close photo viewer",
      previous: "Previous photo",
      next: "Next photo",
      counter: (current, total) => `Photo ${current} of ${total}`,
      error: "Couldn't load this photo",
      retry: "Try again",
    },
  },
  images: [],
};

export { person, social, newsletter, backToTop, home, about, blog, work, gallery, search, footer, ui };
