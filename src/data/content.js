const content = {
  "nav": {
    "items": [
      "About",
      "Experience",
      "Research",
      "Projects",
      "Awards",
      "Skills"
    ]
  },
  "hero": {
    "name": "Viet Hoang Chu",
    "tagline": "Computer science, mathematics, and machine learning.",
    "contact": [
      {
        "label": "viethoangchu@icloud.com",
        "href": "mailto:viethoangchu@icloud.com"
      },
      {
        "label": "github.com/hoang-real",
        "href": "https://github.com/hoang-real"
      }
    ],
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
    "bio": "I'm Viet Hoang Chu, pursuing a combined bachelor’s and master’s in Computer Science, Mathematics, and Statistics at Pitzer College and Claremont Graduate University, graduating in December 2027.\n\nMy experience spans quantitative research at Intercontinental Exchange, machine learning engineering at Adobe, quantitative development at Periwinkle Trading, and operations research at USC Marshall. My research covers graph machine learning with Los Alamos National Laboratory and the classification of non-abelian simple groups. My projects include open-source course scheduling, retrieval-augmented generation, and Fantasy Premier League player selection.",
    "activities": [
      {
        "label": "consulting"
      },
      {
        "label": "journalism (2 papers in the Nepali Times and 1 paper in Policy Form)",
        "href": "https://muckrack.com/hoang-chu"
      },
      {
        "label": "soccer"
      },
      {
        "label": "datathons"
      },
      {
        "label": "hackathons"
      }
    ],
    "gpa": "GPA: 3.96 / 4.0."
  },
  "experience": {
    "entries": [
      {
        "company": "Intercontinental Exchange",
        "role": "Quantitative Research Intern",
        "date": "June – August 2026 · Atlanta, GA",
        "bullets": [
          "Engineered end-of-month property dataset in Python + Spark SQL using as-of joins, rolling statistics, interaction terms, lagged features, and converting timestamped records into next month target labels across 500K+ properties.",
          "Modeled next month activity with logistic regression vs gradient-boosted trees; used recursive feature elimination, walk-forward CV & train-validation gap tracking to limit overfitting, achieving 0.92 train and 0.87 test F1 scores.",
          "Built a Transformer decoder to predict a property’s next event; improved Test Accuracy from 68% to 85% using random recent-window masks and tokenization with tuned percentile-based bucketing for time gap & property value.",
          "Reduced 76% inference latency: coded a KV cache bound by LRU eviction policy and limited 1 compute thread per worker to cut repeated sequence computation and CPU contention, while maintaining concurrent request throughput."
        ]
      },
      {
        "company": "Adobe Inc",
        "role": "Machine Learning Engineer Intern",
        "date": "May – August 2025 · Seattle, WA",
        "bullets": [
          "Trained SentenceTransformers extracting (intent, entity) and scaled training across prompts with in-batch negatives, gradient accumulation, and token length match, expanding 4x train batch size while reducing GPU memory overhead.",
          "Built a centralized prompt retrieval and management service integrating Langfuse for generative creative workflows, reducing prompt iteration time by 75% from 2 hours to 30 minutes, enabling 50+ engineers to test LLM prompts.",
          "Developed an MCP server with GraphQL integration for persistent LLM memory CRUD operations, supporting 1,000+ hourly creative preference updates with structured retrieval and modification of assistant state.",
          "Built automated LLM evaluation infrastructure integrating Langfuse and GitHub Actions CI/CD, testing MCP tool execution and prompt variations across 30+ evaluation datasets to detect behavioral regressions."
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
  "research": {
    "entries": [
      {
        "title": "Graph Machine Learning Research",
        "subtitle": "ML Research · Industrial partner: Los Alamos National Laboratory",
        "description": "Investigated whether graphlet features could make node classification more interpretable and preserve higher-order network structure during graph condensation, which builds smaller synthetic graphs to reduce the cost of training. Built a logistic regression classifier on graphlet counts from a 300-node synthetic network, achieving 85.6% held-out accuracy and recovering the expected coefficient signs for triangles (positive) and three-node paths (negative). Evaluated graphlet-based compression as an alternative to GNN-driven graph condensation, comparing structural fidelity, predictive accuracy, runtime, and memory requirements across real graph datasets and downstream tasks.",
        "tech": [
          "Graphlets",
          "Graph Condensation",
          "GNNs",
          "Logistic Regression"
        ]
      },
      {
        "title": "Classification of Non-Abelian Simple Groups Ordered Up To 168",
        "subtitle": "Abstract Algebra Math Research",
        "description": "Proved the only non-abelian simple group of order < 168 is the Alternating Group by leveraging Sylow & Cayley theorems. Derived constraints on group orders with the Sylow subgroup intersection theorem, and identified normal subgroups & cosets.",
        "tech": [
          "Group Theory",
          "Sylow Theorems",
          "Cayley's Theorem"
        ],
        "link": "https://drive.google.com/file/d/1o9ZnIgAlEt7HGpJe1u1GZrmyS0tw8Uvc/view?usp=sharing"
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
        "title": "Fantasy Premier League Player Selection",
        "subtitle": "Data Science Independent Project",
        "description": "Engineered position-specific (GK, DEF, MID, FWD) features, utilizing lagged terms for recent form, average minutes, past-2-season average opposition rank, and KMeans clustering on playstyles with soft membership. Designed a Knapsack DP algorithm for budget-constrained squad optimization, using a hashmap to reduce the memory constant.",
        "tech": [
          "Feature Engineering",
          "KMeans",
          "Dynamic Programming",
          "Knapsack Optimization"
        ],
        "link": "https://github.com/hoang-real/My-CS/tree/5031cb09e2e30f7c0db07cade312c179a1ca2ab2/Data-Science/Fantasy-Premier-League"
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
    "entries": [
      {
        "title": "Vietnam Math Olympiad",
        "amount": "Gold Medal",
        "description": "Top 12."
      },
      {
        "title": "Asia Pacific Math Olympiad",
        "amount": "Silver Medal"
      }
    ]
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
          "Calculus",
          "Computer Systems",
          "Data Structures & Algorithms in C++",
          "OOP in Java",
          "Big Data in Python",
          "Generative AI Applications"
        ]
      }
    ]
  }
};

export default content;
