// ─── Central data store for Jyoti's portfolio ───────────────────────────────

export const personal = {
  name: "Jyoti Kumari",
  role: "Software Developer",
  tagline: "I build things for the web.",
  location: "Ranchi, Jharkhand",
  email: "jyotika918273@gmail.com",
  phone: "+91-8797075142",
  github: "https://github.com/Jyoti-24-05",
  linkedin: "https://linkedin.com/in/jyoti-kumari-08a0b3287",
  leetcode: "https://leetcode.com/u/SunShine242005/",
  codechef: "https://www.codechef.com/users/zest_smile_68",
  codeforces: "https://codeforces.com/profile/luz_24_05",
  bio: [
    "I'm a final-year Electronics and Communication Engineering student at BIT Mesra with a passion for building software that sits at the intersection of clean architecture and real-world impact.",
    "My work spans full-stack web development, machine learning pipelines, and agentic AI systems. Whether it's engineering a MERN stack platform, building a real-time computer-vision analytics service, or wiring together LLM agents — I care deeply about correctness, performance, and the craft.",
    "Beyond code, I find balance in drawing and painting. There's something about analog creativity that sharpens how I approach design problems — a habit of noticing composition, weight, and negative space.",
  ],
};

export const education = [
  {
    school: "Birla Institute of Technology, Mesra",
    degree: "B.Tech, Electronics & Communication Engineering",
    period: "Sep 2023 – May 2027",
    gpa: "8.62 / 10",
    location: "Ranchi, Jharkhand",
  },
  {
    school: "Delhi Public School, Dhurwa",
    degree: "AISSCE (Class XII)",
    period: "May 2020 – May 2022",
    gpa: "91%",
    location: "Ranchi, Jharkhand",
  },
  {
    school: "St. Anne's Girls' School",
    degree: "Secondary Education (Class X)",
    period: "May 2010 – May 2020",
    gpa: "95%",
    location: "Ranchi, Jharkhand",
  },
];

export const projects = [
  {
    id: 1,
    title: "BitConnect",
    subtitle: "Campus Community Platform",
    description:
      "A campus social platform for students, clubs, and admins with 3-tier RBAC, JWT/Google/GitHub OAuth, and Zod validation. Redis TTL caching with invalidation, Helmet, rate limiting and mongo-sanitize keep the API fast and secure, while Socket.IO powers real-time RSVP notifications and Google Maps covers 7 campus place categories.",
    tech: [ "MERN", "Socket.IO", "Redis", "OAuth", "Cloudinary" ],
    image: "/screenshots/bitconnect.png",
    liveUrl: "https://bit-connect-jyoti-24-05.vercel.app/",
    githubUrl: "https://github.com/Jyoti-24-05/BitConnect_",
    status: "live",
    featured: true,
    highlights: [
      "3-tier RBAC with JWT, Google & GitHub OAuth, Zod validation",
      "Redis TTL caching + invalidation, Helmet, rate limiting, express-mongo-sanitize",
      "Real-time Socket.IO RSVP notifications, Cloudinary/Sharp uploads, Google Maps integration",
    ],
  },
  {
    id: 2,
    title: "Store Intelligence System",
    subtitle: "Real-Time Retail Analytics",
    description:
      "A real-time retail analytics system that detects, tracks and re-identifies people from CCTV footage using YOLOv8 and ByteTrack. An idempotent FastAPI ingest endpoint with PostgreSQL/SQLite persistence handles events reliably, and the service is containerised with Docker and covered by 27 pytest cases.",
    tech: ["Python", "YOLOv8", "ByteTrack", "FastAPI", "SQLAlchemy", "Docker"],
    image: "/screenshots/store-intelligence.png",
    liveUrl: "https://youtu.be/t9r-6b6n4ng",
    githubUrl: "https://github.com/Jyoti-24-05/store-intelligence-system",
    status: "live",
    featured: true,
    highlights: [
      "Person detection, tracking and re-ID from CCTV using YOLOv8 + ByteTrack",
      "Idempotent /events/ingest endpoint with PostgreSQL/SQLite persistence",
      "Dockerised, with 27 pytest cases for API, ingestion and edge cases",
    ],
  },
  
  {
    id: 3,
    title: "Musix",
    subtitle: "Full-Stack Music Streaming Platform",
    description:
      "A Spotify-inspired music streaming platform with real-time chat, dynamic playlists, live listening activity, and an admin dashboard for complete catalog management.",
    tech: ["MERN Stack", "Socket.io", "Tailwind CSS", "JWT", "Cloudinary"],
    image: "/screenshots/musix.png",
    liveUrl: "https://musix-7xhg.onrender.com",
    githubUrl: "https://github.com/Jyoti-24-05/spotify2.0",
    status: "live",
    featured: true,
    highlights: [
      "Real-time messaging & live listening activity via Socket.io",
      "Admin dashboard with full CRUD for songs, albums, artists, users",
      "Responsive dark-themed UI with seamless audio playback",
    ],
  },
  {
    id: 4,
    title: "Article → Podcast Agent",
    subtitle: "End-to-End AI Audio Pipeline",
    description:
      "An agentic AI pipeline that turns a web article into a downloadable MP3 in under 30 seconds — Firecrawl scraping, Groq LLaMA 3.3 70B summarisation and ElevenLabs voice synthesis, with multi-provider error recovery across free-tier APIs.",
    tech: ["Python", "Streamlit", "Groq", "ElevenLabs", "Firecrawl"],
    image: "/screenshots/podcast-agent.png",
    liveUrl: "https://5mftrnudx9kaescr3zqivz.streamlit.app/",
    githubUrl: "https://github.com/Jyoti-24-05/agno",
    status: "live",
    featured: true,
    highlights: [
       "Firecrawl → Groq LLaMA 3.3 70B → ElevenLabs TTS in under 30 seconds",
      "Dynamic API-key management and graceful handling of 3 ElevenLabs failure states",
      "Content truncation and multi-provider error recovery on free-tier APIs",
    ],
  },
  
  {
    id: 5,
    title: "ELBIDS — Intrusion Detection",
    subtitle: "Multi-Modal ML Security System",
    description:
      "A multi-modal ML pipeline that fuses structured NSL-KDD network telemetry with unstructured HDFS logs via TF-IDF into a 91-dimensional feature space, compressed by a deep autoencoder. A stacked XGBoost, Random Forest and Logistic Regression ensemble reaches 95.98% accuracy and 1.00 ROC-AUC.",
    tech: ["Python", "Scikit-Learn", "TensorFlow", "XGBoost"],
    image: "/screenshots/nids.png",
    liveUrl: null,
    paperUrl: "https://drive.google.com/file/d/1wdKusEAYzNJ4IhhA1NKOVNKzMulrw4lG/view?usp=drivesdk",
    githubUrl: "https://github.com/Jyoti-24-05/ELBIDS",
    status: "Paper Under Review",
    featured: false,
    highlights: [
      "Fused 41 NSL-KDD features with 50 HDFS log features into a 91-dim space",
      "Deep autoencoder (91→64→32→10) for non-linear dimensionality reduction",
      "Compared five models and ensembles; stacked model hit 95.98% accuracy, 1.00 ROC-AUC",
    ],
  },
  {
    id: 6,
    title: "gst-invoice-generator",
    subtitle: "Automated GST Invoice Generator",
    description:
      "A free, professional GST Invoice Generator built for Indian businesses and freelancers. Fill in seller and buyer details, add line items with GST rates, and get a live invoice preview that auto-calculates CGST/SGST for intra-state and IGST for inter-state transactions. Download the final invoice as a PDF in one click — no login, no ads, no cost.",
    tech: ["MERN", "jsPDF", "html2canvas", "Axios", "Vercel (frontend)", "Render (backend)"],
    image: "/screenshots/gst-invoice-generator.png",
    liveUrl: "https://gst-invoice-generator-jyoti-24-05.vercel.app/",
    githubUrl: "https://github.com/Jyoti-24-05/gst-invoice-generator",
    status: "live",
    featured: true,
    highlights: [
      
    ],
  },
];

export const skills = {
  languages: ["C++", "Python", "JavaScript", "TypeScript", "SQL", "HTML/CSS"],
  web: ["React.js", "Next.js", "Node.js", "Express.js", "FastAPI", "REST APIs", "Socket.IO", "Tailwind CSS"],
  databases: ["MongoDB", "PostgreSQL", "Redis"],
  tools: ["Git", "GitHub", "Docker", "Linux", "Postman", "CI/CD"],
  ml: ["TensorFlow", "Scikit-Learn", "XGBoost", "OpenCV", "NumPy", "Pandas", "RAG", "LangChain", "pytest"],
  concepts: ["DSA", "OOP", "DBMS", "Operating Systems", "Computer Networks"],
};
export const experience = [
  {
    role: "AI/ML Intern",
    org: "CCL Ranchi — APT Attribution Engine",
    location: "Ranchi, Jharkhand",
    period: "June 2026 – July 2026",   
    liveUrl: "https://apt-attribution-engine-3ercpguq6nmlectyqrzrj5.streamlit.app/",
    githubUrl: "https://github.com/Jyoti-24-05/APT-Attribution-Engine",
    Certificate: "https://drive.google.com/file/d/18-LnKPmZky1amr2h-hKC3TNNXxUQeKdG/view?usp=drivesdk",
    bullets: [
      "Engineered a modular inference service that maps observed MITRE ATT&CK techniques to Top-3 threat-actor groups, serving predictions in under 200 ms.",
      "Designed an end-to-end STIX 2.1 data pipeline transforming 168 documented groups into versioned, schema-consistent feature artifacts for model training and analytics.",
      "Strengthened reliability with pytest contract and edge-case tests, latency benchmarks, and a data-integrity audit to detect any train/test leakage.",
    ],
  },
  {
    role: "Executive Body Member",
    org: "Institute of Engineering and Technology (IET)",
    location: "BIT Mesra",
    period: "Sep 2024 – Present",
    bullets: [
      "Organised and facilitated 3+ coding competitions with 200+ participants, strengthening campus programming culture.",
      "Managed an executive board of 5 members with weekly syncs to track and drive club initiatives.",
      "Mentored junior developers on best practices in coding, system design, and project execution.",
    ],
  },
];

export const achievements = [
  {
    icon: "",
    title: "Purplle Tech Challenge 2026 — Finalist",
    description:
      "Ranked in the top 8% of 35,000+ registered candidates; built a store-intelligence system using CCTV analytics, real-time event streaming and production-grade APIs.",
    link: "https://drive.google.com/file/d/1-lejBzxgrS0h2ohCa6qKy2G-KakAMaZu/view?usp=drivesdk",
  },
  {
    icon: "",
    title: "Flipkart GRiD 8.0 — Semi-Finalist",
    description:
      "Advanced to Round 3 of Flipkart's national engineering challenge.",
    link: "https://drive.google.com/file/d/1E5VCenZyly25WzkLpRCkOS40ec2Ozjnu/view?usp=drivesdk",
  },
  {
    icon: "",
    title: "EY Hackathon",
    description:
      "Built Loanease — an AI-driven conversational assistant automating personal loan acquisition, solving a challenge proposed by TATA Capital.",
  },
  {
    icon: "",
    title: "400+ Problems Solved",
    description:
      "LeetCode Knight, Codeforces Specialist and CodeChef 3★ — consistent contest participation across platforms.",
  },
  {
    icon: "",
    title: "Executive Body Member, IET BIT Mesra",
    description:
      "Organised and coordinated multiple campus coding competitions involving 200+ participants.",
  },
];