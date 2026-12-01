const content = {
  "nav": {
    "items": [
      "About",
      "Experience",
      "Projects",
      "Skills"
    ]
  },
  "hero": {
    "name": "Viet Hoang Chu",
    "tagline": "Computer science, mathematics, and machine learning.",
    "phrases": [
      "machine learning",
      "software engineering",
      "mathematics"
    ],
    "statusBadges": [
      "Computer Science · Mathematics · Statistics",
      "Pitzer College & Claremont Graduate University"
    ]
  },
  "about": {
    "bio": "I'm Viet Hoang Chu, pursuing a combined bachelor’s and master’s in Computer Science, Mathematics, and Statistics at Pitzer College and Claremont Graduate University, graduating in May 2027.\n\nMy experience spans data and machine learning at Intercontinental Exchange, agentic AI at Adobe, quantitative development at Periwinkle Trading, and operations research at USC Marshall. My projects include open-source course scheduling, retrieval-augmented generation, and an FPL injury-news monitoring project.\n\nGPA: 3.963 undergraduate · 4.0 graduate."
  },
  "experience": {
    "entries": [
      {
        "company": "Intercontinental Exchange",
        "role": "Data and Machine Learning Intern",
        "date": "May – August 2026 · Atlanta, GA",
        "bullets": [
          "Engineered an end-of-month property dataset in PySpark using as-of joins, rolling & expanding statistics, interaction terms, lagged features, and converting timestamped records into next-month target labels across 500K+ properties.",
          "Modeled next-month activity with logistic regression vs gradient-boosted trees; used recursive feature elimination, walk-forward CV & train-validation gap tracking to limit overfitting, achieving 0.92 train and 0.87 test F1 scores.",
          "Built a Transformer decoder to predict a property’s next event; improved test accuracy from 68% to 85% using random recent-window masks and tokenization with tuned percentile-based bucketing for time gap & property value.",
          "Reduced inference latency by 76%: coded a KV cache bound by an LRU eviction policy and limited each worker to 1 compute thread to cut repeated sequence computation and CPU contention, while maintaining concurrent request throughput."
        ]
      },
      {
        "company": "Adobe Inc",
        "role": "Machine Learning Engineer Intern · Adobe Express Agentic AI",
        "date": "May – August 2025 · Seattle, WA",
        "bullets": [
          "Built a prompt management service integrating Langfuse, using a Hash Map for environment-specific version resolution and an LRU Cache for prompt retrieval, cutting iteration time by 75% from > 2 hours to ~ 30 minutes.",
          "Fine-tuned SentenceTransformers with contrastive learning and in-batch negatives to retrieve canonical intent-entity pairs via cosine similarity, mapping semantically equivalent advertiser prompts into consistent creative controls.",
          "Engineered an incremental conversation summarization pipeline using Claude Opus API, applying token-budget thresholds and sliding-window context retention to compress older messages across 10,000+ daily conversations.",
          "Implemented persistent agent memory via MCP tools with schema-validated CRUD operations, idempotent writes, and optimistic concurrency control to prevent duplicate or conflicting updates across hourly user preference writes.",
          "Built an automated LLM regression testing framework using Langfuse and GitHub Actions, utilizing bounded asynchronous task queues and concurrent workers to compare prompt versions and validate MCP tool execution."
        ]
      },
      {
        "company": "Periwinkle Trading",
        "role": "Quantitative Developer Co-Op",
        "date": "January – May 2024 · Washington, DC",
        "bullets": [
          "Designed and implemented a C++ library using OOP abstractions to make repeated Jupyter run idempotent and deterministic, with a versioned compute DAG, dependency invalidation, memoization, and topological scheduling.",
          "Implemented a persistent order-statistic tree with subtree augmentation and path-copying updates to maintain real-time signal rankings, for O(log n) rank update and O(log n + k) top-k retrieval, to avoid repeated data re-sorting."
        ]
      },
      {
        "company": "USC Marshall School of Business",
        "role": "Operations Research Assistant · Advisor: Vishal Gupta",
        "date": "June – August 2023 · Los Angeles, CA",
        "bullets": [
          "Proposed and implemented an LSTM encoder-decoder to predict stopping sequences, addressing limitations of TSP solvers for last-mile delivery under non-stationary conditions (e.g. traffic, weather) and asymmetric cost matrices.",
          "Investigated weight initialization algorithms from major categories, including random-based, structured, and evolutionary and nature-based initializations, whose performance is highly sensitive to the initialization scheme.",
          "Utilized attention mechanisms to capture context-dependent relationships matching experienced drivers in field tests."
        ]
      }
    ]
  },
  "projects": {
    "entries": [
      {
        "title": "Hyperschedule",
        "subtitle": "Open Source Contributor · 2023–2025",
        "description": "Contributed to a full-stack course search platform aggregating data from five university APIs. Built an asynchronous API client and weighted round-robin load balancer, designed PostgreSQL read replicas with asynchronous replication, and wrote a BeautifulSoup scraper with a custom snapshot queue to address periodically missing values.",
        "tech": [
          "Python",
          "BeautifulSoup",
          "PostgreSQL",
          "Async APIs",
          "Load Balancing"
        ],
        "metrics": "Used by 4,163 of 6,000 students; 4,500+ requests/hour; 60% lower primary database load.",
        "link": null
      },
      {
        "title": "RAG Law Partner",
        "subtitle": "Independent Project · 2025",
        "description": "Built a retrieval-augmented legal assistant using the OpenAI API and a vector database for semantic search over 10,000+ law documents. Added user-rating feedback to refine retrieval and ranking, and optimized chunking with sliding windows and semantic boundaries to preserve legal context.",
        "tech": [
          "OpenAI API",
          "RAG",
          "Vector Search",
          "Text Chunking"
        ],
        "link": null
      },
      {
        "title": "Fantasy Premier League Player Recommendation",
        "subtitle": "Independent Project · 2026",
        "description": "Developed an automated agent to monitor football injury news, identify affected players, and estimate their probability of missing upcoming matches to inform Fantasy Premier League player recommendations.",
        "tech": [
          "News Extraction",
          "LLM Agents",
          "Probabilistic Modeling",
          "Fantasy Premier League"
        ],
        "link": null
      },
      {
        "title": "ImageBERT Dataset Pipeline",
        "subtitle": "Distributed ML Data Infrastructure",
        "description": "Developed a distributed web-scraping prototype in Go to generate webpage screenshots paired with token bounding boxes for visual language-model pretraining. Implemented leader–worker URL assignment over RPC, concurrent headless Chrome scraping, and DOM Range-based token localization. Added screenshot-based text visibility checks, CSV annotation export, and Python/OpenCV tools to inspect generated samples.",
        "tech": [
          "Go",
          "RPC",
          "chromedp",
          "JavaScript",
          "Python",
          "OpenCV"
        ],
        "link": null
      }
    ]
  },
  "awards": {
    "entries": []
  },
  "skills": {
    "categories": [
      {
        "label": "Programming Languages",
        "color": "yellow",
        "items": [
          "Python",
          "C++",
          "SQL",
          "Java",
          "JavaScript",
          "TypeScript"
        ]
      },
      {
        "label": "Data & Machine Learning",
        "color": "mint",
        "items": [
          "PyTorch",
          "SentenceTransformers",
          "Langfuse",
          "Claude API",
          "MCP",
          "RAG",
          "BeautifulSoup",
          "PySpark",
          "PostgreSQL"
        ]
      },
      {
        "label": "Software & Infrastructure",
        "color": "peach",
        "items": [
          "AWS",
          "Azure",
          "Grafana",
          "GitHub Actions",
          "Docker",
          "Kubernetes",
          "REST APIs",
          "React",
          "Django",
          "Flask",
          "Git"
        ]
      },
      {
        "label": "Coursework",
        "color": "yellow",
        "items": [
          "Probability & Statistics",
          "Linear & Real Analysis",
          "Machine Learning",
          "Deep Learning",
          "NLP",
          "Computer Systems",
          "Data Structures & Algorithms",
          "Generative AI"
        ]
      }
    ]
  }
};

export default content;
