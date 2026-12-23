import { About, BackToTop, Blog, Gallery, Home, Newsletter, Person, Social, Work, Search, Footer } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Phuoc Khanh",
  lastName: "Le",
  name: "Phuoc Khanh Le",
  role: "Ingénieur Machine Learning",
  avatar: "/images/avatar.svg",
  email: "phuockhanhnk94@gmail.com",
  location: "Europe/Paris", // IANA time zone identifier
  languages: ["Vietnamien", "Anglais", "Français"],
  locale: "fr",
};

// Strings of the parts added for this site (language switch, CV buttons)
const ui = {
  switchLanguage: "English",
  switchLanguageAria: "View the site in English",
  downloadCv: "Télécharger le CV",
  caseStudy: "Lire l'étude de cas",
};

const newsletter: Newsletter = {
  display: false,
  title: <>Newsletter</>,
  description: <></>,
};

const backToTop: BackToTop = {
  label: "Retour en haut",
};

const search: Search = {
  label: "Rechercher",
  sections: {
    pages: "Pages",
    actions: "Actions",
    links: "Liens",
  },
  actions: {
    theme: "Passer en thème clair ou sombre",
    copyEmail: "Copier l'adresse e-mail",
    emailCopied: "Adresse e-mail copiée.",
    rss: "Flux RSS",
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
  connect: { display: true, title: "Contact" },
  columns: [],
};

const home: Home = {
  path: "/",
  image: "/images/og/home.png",
  label: "Accueil",
  title: `${person.name} – Ingénieur Machine Learning`,
  description:
    "Ingénieur machine learning : agents LLM, recherche d'information, entraînement de modèles et mise en production.",
  headline: <>Je construis des agents LLM, et la recherche, l'entraînement et le déploiement qui les font tourner</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Mira Companion</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Projet phare
        </Text>
      </Row>
    ),
    href: "/work/agentic-llm-system",
  },
  subline: (
    <>
      Je suis {person.firstName}, ingénieur machine learning chez{" "}
      <Text as="span" className="font-xl" weight="strong">
        Meltwater
      </Text>{" "}
      (ex-Linkfluence), où j'écris le harnais d'agent et l'évaluation de Mira Companion,
      l'assistant IA de la plateforme Meltwater. Avant cela, j'entraînais des transformers et des modèles de vision, et je le fais
      toujours.
    </>
  ),
  availability: "Ouvert à de nouvelles opportunités",
  ticker: [
    "Agents LLM",
    "RAG & recherche hybride",
    "Évaluation de LLM",
    "Distillation de modèles",
    "Vision par ordinateur",
    "MLOps",
  ],
  contact: {
    title: "Discutons",
    description: "Je suis ouvert aux postes d'ingénieur machine learning. Le plus simple pour me joindre : l'e-mail.",
    links: ["Email", "LinkedIn", "GitHub"],
  },
  galleryMarquee: {
    title: "Galerie",
    linkLabel: "Toutes les photos",
  },
  featuredPosts: {
    title: "Articles",
    linkLabel: "Tous les articles",
  },
};

const about: About = {
  path: "/about",
  label: "À propos",
  title: `À propos – ${person.name}`,
  description: `${person.name}, ingénieur machine learning : expérience, formation et compétences`,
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
    { label: "CV · Systèmes LLM & déploiement", href: "/cv/phuoc-khanh-le-llm-systems.pdf" },
    { label: "CV · Entraînement, recherche & MLOps", href: "/cv/phuoc-khanh-le-ml-retrieval.pdf" },
  ],
  intro: {
    display: true,
    title: "Présentation",
    description: (
      <>
        Ingénieur machine learning, je construis des agents LLM, des pipelines RAG et des
        frameworks d'évaluation en production, et je déploie des services LLM et ML avec FastAPI,
        Docker, Kubernetes et la CI/CD. Je viens de l'entraînement de modèles : fine-tuning de
        transformers, distillation de connaissances et vision par ordinateur. J'ai étudié
        l'intelligence artificielle et la science des données à l'Université de Technologie de
        Compiègne.
      </>
    ),
  },
  work: {
    display: true,
    title: "Expérience professionnelle",
    experiences: [
      {
        company: "Linkfluence / Meltwater",
        timeframe: "Nov. 2022 – aujourd'hui",
        role: "Ingénieur Machine Learning · confirmé depuis 2025",
        achievements: [
          <>
            Écriture du harnais d'agent et du cadre d'évaluation de Mira Companion, l'assistant
            IA intégré à la plateforme Meltwater.
          </>,
          <>
            Développement de systèmes d'agents LLM pour l'analyse des réseaux sociaux et de
            l'actualité : compréhension des requêtes, recherche, raisonnement en plusieurs étapes
            et exécution structurée d'outils.
          </>,
          <>
            Construction du harnais d'agents : gestion du contexte sur système de fichiers, skills
            modulaires, chargement dynamique des instructions et orchestration structurée des
            outils.
          </>,
          <>
            Mise en place d'une recherche hybride combinant recherche dense, BM25 sur
            Elasticsearch et reranking Cohere.
          </>,
          <>
            Création de jeux de données et de benchmarks d'évaluation pour les agents, alliant
            évaluateurs déterministes et LLM-as-a-judge sur l'exécution des outils, les étapes
            intermédiaires et la réponse finale, avec Langfuse pour le tracing et l'analyse des
            échecs.
          </>,
          <>
            Services FastAPI, Pydantic et Python asynchrone pour les workflows d'agents ;
            déploiement des services LLM et ML avec Docker, Kubernetes (AKS) et GitHub Actions, et
            optimisation de leur latence et de leur passage à l'échelle.
          </>,
          <>
            Entraînement d'un modèle enseignant XLM-RoBERTa-base pour la classification
            hiérarchique multilingue de textes, puis distillation en plusieurs étapes (pertes sur
            les logits et l'attention) vers un élève de 6 couches, quatre fois plus petit,
            couvrant une centaine de langues. Outils de nettoyage de données qui ont rendu les
            données d'entraînement exploitables.
          </>,
          <>
            Intégration en production de modèles BERT de classification et de clustering, d'OCR
            et de reconnaissance de logos ; petit projet de géolocalisation de photos avec CLIP.
          </>,
        ],
        images: [],
      },
      {
        company: "Sinequa",
        timeframe: "Févr. 2022 – juil. 2022",
        role: "Stagiaire Data Scientist / Ingénieur Machine Learning",
        achievements: [
          <>
            Fine-tuning de bout en bout d'un BERT pré-entraîné pour l'extraction de mots-clés,
            étendu aux documents longs par passages chevauchants et agrégation des scores au niveau
            du document.
          </>,
          <>
            Réimplémentation de BERT-JointKPE en PyTorch Lightning et reproduction des résultats de
            l'article ; l'entraînement sur quatre jeux combinés et sur les documents longs complets
            a fait passer le F1 de 0,322 à 0,375.
          </>,
          <>
            Remplacement de BERT par DistilBERT : latence par document de 0,437 s à 0,276 s sur
            CPU, pour une faible perte de F1.
          </>,
          <>
            Conversion de modèles PyTorch vers ONNX, optimisation de l'inférence avec ONNX Runtime
            et intégration dans l'environnement de production de Sinequa : gestionnaire de
            modèles, API d'extraction, routes HTTP et commande d'indexation.
          </>,
        ],
        images: [],
      },
      {
        company: "KDE / digiKam",
        timeframe: "Étés 2021 et 2022",
        role: "Contributeur Google Summer of Code",
        achievements: [
          <>
            2021 : refonte en C++ des détecteurs classiques de l'Image Quality Sorter de digiKam
            (flou, bruit, exposition, compression), multithreading, et prise en compte des
            collimateurs AF pour Nikon, Canon, Sony et Panasonic.
          </>,
          <>
            2022 : développement de modèles de deep learning pour l'évaluation de la qualité esthétique
            des images, intégrés à l'Image Quality Sorter de digiKam, le gestionnaire de photos
            open source de KDE.
          </>,
          <>
            Reformulation du score esthétique en classification à trois classes et jeu
            d'entraînement combiné (AVA, EVA, KonIQ-10k, SPAQ) ; le modèle InceptionV3 atteint 83 %
            de précision sur EVA contre 39 % pour les détecteurs de distorsion existants, en plus
            rapide.
          </>,
          <>
            Intégration en C++ via OpenCV DNN : classe de détection, tests unitaires, interface de
            réglages et mise en cache du modèle.
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true,
    title: "Formation",
    institutions: [
      {
        name: "Université de Technologie de Compiègne (UTC)",
        description: (
          <>
            Diplôme d'ingénieur (niveau master), 2017 – 2022. Spécialisation en intelligence
            artificielle et science des données. GPA 4,22/5.
          </>
        ),
      },
    ],
  },
  technical: {
    display: true,
    title: "Compétences techniques",
    skills: [
      {
        title: "LLM & agents",
        description: <>Harnais d'agents, tool calling, RAG, et l'évaluation de tout cela.</>,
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
        title: "Recherche d'information",
        description: <>Recherche lexicale, dense et hybride, avec reranking.</>,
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
        description: <>Fine-tuning, distillation et modèles de vision en PyTorch.</>,
        tags: [
          { name: "PyTorch" },
          { name: "Transformers" },
          { name: "Distillation" },
          { name: "CLIP" },
          { name: "CNNs" },
        ],
        images: [],
      },
      {
        title: "Déploiement & MLOps",
        description: <>Mettre modèles et agents en production, et les garder rapides.</>,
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
  title: "Articles",
  description: `Writing by ${person.name}`,
  mobileToc: {
    title: "Sur cette page",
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
  label: "Projets",
  title: `Projets – ${person.name}`,
  description: `Projets de machine learning de ${person.name}`,
  relatedWriting: {
    title: "Articles liés",
    fromProject: "Issu du projet",
  },
  projectNavigation: {
    label: "Autres projets",
    previous: "Projet précédent",
    next: "Projet suivant",
  },
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Galerie",
  title: `Galerie – ${person.name}`,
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
