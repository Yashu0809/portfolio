import type {
  CertificateItem,
  InternshipItem,
  ProjectItem,
  SkillCategory,
} from '../types/portfolio';

export const PROFILE = {
  firstName: 'Jillella',
  lastName: 'Yashwanth',
  fullName: 'Jillella Yashwanth',
  monogram: 'jy',
  headlineRole: 'AI & Data Science · Backend Engineering',
  domains: ['Python', 'FastAPI', 'Machine Learning', 'SQL'],
  summary:
    'B.Tech graduate in AI & Data Science (CGPA 9.53) with two internships and experience building backend and full-stack AI applications with Python, FastAPI, REST APIs and SQL databases. Skilled in Node.js, TypeScript and Git; seeking a Software Development Engineer internship.',
  email: 'yashwanthj987@gmail.com',
  phone: '+91 9381937889',
  linkedin: 'https://linkedin.com/in/yashwanthjillella',
  github: 'https://github.com/Yashu0809',
  resumePdf: '/assets/aistudio/Yashwanth_Jillella_Resume_Outbox_f2198183.pdf',
  focusAreas: [
    'Backend & REST APIs',
    'Applied AI & ML',
    'SQL & Data Pipelines',
  ],
};

export const EDUCATION = {
  institution: 'The Apollo University',
  degree: 'B.Tech in AI & Data Science',
  period: 'Sep 2022 – Jul 2026',
  cgpa: '9.53',
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    index: '01',
    label: 'Languages',
    items: [
      'TypeScript',
      'JavaScript',
      'Python',
      'SQL',
      'C',
      'Swift',
      'Object-Oriented Programming',
    ],
  },
  {
    id: 'backend',
    index: '02',
    label: 'Backend',
    items: [
      'Node.js',
      'FastAPI',
      'REST API Design',
      'Modular three-layer architecture',
      'Input validation',
    ],
  },
  {
    id: 'frontend',
    index: '03',
    label: 'Frontend & UI',
    items: ['HTML', 'CSS', 'SwiftUI', 'Streamlit', 'Tkinter'],
  },
  {
    id: 'databases',
    index: '04',
    label: 'Databases',
    items: ['MySQL', 'PostgreSQL', 'SQLite'],
  },
  {
    id: 'tools-cloud',
    index: '05',
    label: 'Tools & Cloud',
    items: ['Git', 'GitHub', 'Docker', 'AWS', 'Google Cloud'],
  },
  {
    id: 'ai-ml',
    index: '06',
    label: 'AI / ML',
    items: [
      'Scikit-learn',
      'PyTorch',
      'OpenCV',
      'CLIP',
      'CNNs',
      'LLMs',
      'Model Fine-tuning',
      'OpenAI',
      'Regression',
      'Classification',
      'Clustering (Random Forest, Extra Trees, Gradient Boosting, SVM, KNN, K-Means)',
      'PCA',
      'Feature Engineering',
    ],
  },
  {
    id: 'data-eval',
    index: '07',
    label: 'Data & Evaluation',
    items: [
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Plotly',
      'Accuracy',
      'Precision',
      'Recall',
      'F1',
      'R2',
      'MAE',
      'MSE',
      'MAPE',
    ],
  },
];

export const INTERNSHIPS: InternshipItem[] = [
  {
    id: 'addition-consulting',
    index: '01',
    role: 'Data Science Intern',
    company: 'Addition Consulting Services',
    period: 'May 2025 – Jul 2025',
    highlights: [
      'Built a wind power forecasting tool from turbine data (wind speed, RPM, temperature, reactive power) with a Streamlit GUI.',
      'Preprocessed data (imputation, outlier removal, PCA) and benchmarked six regression models on MAE, MSE, R2 and MAPE; KNN performed best.',
      'Worked in a small team, debugging from the data pipeline to the user interface.',
      'Built the Supermarket Billing System using Webcam (CLIP) for real-time barcode-free product recognition during the internship.',
    ],
    skillsApplied: [
      'Python',
      'Streamlit',
      'Scikit-learn',
      'Pandas',
      'NumPy',
      'PCA',
      'Regression',
      'KNN',
      'MAE',
      'MSE',
      'R2',
      'MAPE',
      'PyTorch',
      'CLIP',
      'OpenCV',
      'Tkinter',
    ],
    repoUrl: 'https://github.com/Yashu0809/wind-power-forecasting',
    repoLabel: 'wind-power-forecasting',
    certificateId: 'addition-internship',
  },
  {
    id: 'apollo-aimsr',
    index: '02',
    role: 'Machine Learning Intern',
    company: 'Apollo AIMSR',
    period: 'Apr 2024 – Jul 2024',
    highlights: [
      'Developed SVM and Random Forest models to predict breast cancer severity from clinical and genetic data (ER, PR, HER2, TNBC).',
      'Applied feature selection (RFE, correlation analysis); evaluated with accuracy, precision, recall and F1-score.',
    ],
    skillsApplied: [
      'Python',
      'Scikit-learn',
      'SVM',
      'Random Forest',
      'Feature Engineering',
      'Pandas',
      'NumPy',
      'Accuracy',
      'Precision',
      'Recall',
      'F1',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'pulse',
    index: '01',
    slug: 'pulse',
    title: 'Pulse: Paid Audio-Call App & Billing Backend',
    tagline: 'Idempotent per-minute call billing backed by SQLite and SwiftUI.',
    period: 'Dec 2026',
    categories: ['Backend & API', 'iOS & Full-Stack'],
    summary:
      'SQLite-backed REST API for mock-OTP authentication, wallet top-ups, and per-minute audio call billing, paired with a native SwiftUI iOS client using URLSession async/await.',
    highlights: [
      'Built a SQLite-backed REST API for mock-OTP authentication, wallet top-ups and per-minute call billing, with a native SwiftUI iOS client using URLSession async/await.',
      'Engineered idempotent billing with BEGIN IMMEDIATE transactions and a unique (call_id, minute_index) constraint, preventing double charges and ending calls at zero balance.',
      'Wrote 7 unit tests covering OTP expiry, duplicate heartbeats, double-tap safety and zero-balance termination.',
    ],
    skillsApplied: ['Python 3', 'SQLite', 'REST API', 'Swift', 'SwiftUI'],
    repoUrl: 'https://github.com/Yashu0809/pulse',
    snippetLabel: 'pulse / billing transaction',
    snippetLanguage: 'sql',
    snippetCode: `BEGIN IMMEDIATE;

CREATE TABLE IF NOT EXISTS call_charges (
  call_id       TEXT    NOT NULL,
  minute_index  INTEGER NOT NULL,
  amount        INTEGER NOT NULL,
  UNIQUE(call_id, minute_index)
);

-- Prevents duplicate charges on repeated heartbeats
-- and terminates the active call at zero balance.`,
  },
  {
    id: 'plant-nexus',
    index: '02',
    slug: 'plant-nexus',
    title: 'Plant NEXUS: AI-Powered Monitoring System for Sponge Iron Plants',
    tagline: 'Six-module industrial ML platform with real-time alerts and dashboards.',
    period: 'Nov 2025 – Apr 2026',
    categories: ['Backend & API', 'AI / ML'],
    summary:
      'Modular three-layer monitoring platform covering Predictive Maintenance, Supply Chain Risk, Energy, Air Quality, HR, and Vehicle Monitoring with FastAPI, PostgreSQL, and Streamlit.',
    highlights: [
      'Developed a six-module platform (Predictive Maintenance, Supply Chain Risk, Energy, Air Quality, HR, Vehicle Monitoring) using FastAPI, PostgreSQL and Streamlit.',
      'Deployed Random Forest, K-Means and Regression models for real-time predictions, automated alerts and interactive dashboards.',
      'Designed a modular three-layer architecture with input validation; evaluated models on accuracy, precision, recall and R2.',
    ],
    skillsApplied: [
      'FastAPI',
      'Streamlit',
      'PostgreSQL',
      'Scikit-learn',
      'Random Forest',
      'K-Means',
      'Regression',
      'REST API Design',
      'Input Validation',
    ],
    repoUrl: 'https://github.com/Yashu0809/plant-nexus',
    snippetLabel: 'plant-nexus / architecture',
    snippetLanguage: 'python',
    snippetCode: `MODULES = [
  "predictive_maintenance",
  "supply_chain_risk",
  "energy_monitoring",
  "air_quality",
  "hr_analytics",
  "vehicle_monitoring",
]

# Three-layer FastAPI + PostgreSQL + Streamlit stack
# Models: Random Forest, K-Means, Regression`,
  },
  {
    id: 'supermarket-billing',
    index: '03',
    slug: 'supermarket-billing-system',
    title: 'Supermarket Billing System using Webcam (CLIP)',
    tagline: 'Barcode-free real-time product recognition and automated billing.',
    period: 'May 2025 – Jul 2025',
    context: 'Built during internship at Addition Consulting Services',
    categories: ['Computer Vision', 'AI / ML'],
    summary:
      'End-to-end computer vision billing and inventory management pipeline built with PyTorch, CLIP, OpenCV, and Tkinter for real-time webcam checkout without barcode scanning.',
    highlights: [
      'Developed real-time product recognition without barcode scanning, achieving 89% accuracy.',
      'Delivered an automated billing and inventory management pipeline using an end-to-end computer vision workflow.',
    ],
    skillsApplied: ['PyTorch', 'CLIP', 'OpenCV', 'Tkinter', 'Python'],
    repoUrl: 'https://github.com/Yashu0809/supermarket-billing-system',
    snippetLabel: 'supermarket-billing / vision pipeline',
    snippetLanguage: 'python',
    snippetCode: `# Webcam capture -> CLIP zero-shot / embedding match
# -> automated cart billing & inventory update

pipeline = [
  "OpenCV live frame capture",
  "PyTorch + CLIP product recognition (89% accuracy)",
  "Tkinter billing & inventory management UI",
]`,
  },
  {
    id: 'wind-power-forecasting',
    index: '04',
    slug: 'wind-power-forecasting',
    title: 'Wind Power Forecasting Tool',
    tagline: 'Turbine power regression benchmarking with interactive Streamlit GUI.',
    period: 'May 2025 – Jul 2025',
    context: 'Built during internship at Addition Consulting Services',
    categories: ['AI / ML'],
    summary:
      'Forecasting tool trained on turbine sensor readings (wind speed, RPM, temperature, reactive power) with automated preprocessing, PCA, and six-model regression benchmarking.',
    highlights: [
      'Built a wind power forecasting tool from turbine data (wind speed, RPM, temperature, reactive power) with a Streamlit GUI.',
      'Preprocessed data (imputation, outlier removal, PCA) and benchmarked six regression models on MAE, MSE, R2 and MAPE; KNN performed best.',
      'Worked in a small team, debugging from the data pipeline to the user interface.',
    ],
    skillsApplied: [
      'Python',
      'Streamlit',
      'Scikit-learn',
      'Pandas',
      'NumPy',
      'PCA',
      'Regression',
      'KNN',
      'MAE',
      'MSE',
      'R2',
      'MAPE',
    ],
    repoUrl: 'https://github.com/Yashu0809/wind-power-forecasting',
    snippetLabel: 'wind-power-forecasting / benchmark',
    snippetLanguage: 'python',
    snippetCode: `features = ["wind_speed", "rpm", "temperature", "reactive_power"]
preprocessing = ["imputation", "outlier_removal", "PCA"]
metrics = ["MAE", "MSE", "R2", "MAPE"]

# Benchmarked six regression models;
# KNN achieved the best forecasting performance.`,
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'nptel-data-science',
    name: 'Data Science for Engineers — NPTEL IIT Madras (Elite)',
    imageUrl: '/assets/certificates/nptel-data-science.png',
    pdfUrl: '/assets/aistudio/NPTEL_certificate_dcba8e7a.pdf',
    issuer: 'NPTEL · IIT Madras',
    date: 'Jul – Sep 2024',
  },
  {
    id: 'ibm-data-fundamentals',
    name: 'Data Fundamentals — IBM SkillsBuild',
    imageUrl: '/assets/certificates/ibm-data-fundamentals.png',
    pdfUrl: '/assets/aistudio/IBM_Data_fundamentals_certificate_7d341a2c.pdf',
    issuer: 'IBM SkillsBuild',
    date: 'Oct 29, 2025',
  },
  {
    id: 'deloitte-data-analytics',
    name: 'Data Analytics Job Simulation — Deloitte (Forage)',
    imageUrl: '/assets/certificates/deloitte-data-analytics.png',
    pdfUrl: '/assets/aistudio/Deloitte_Data_Analytics_simulation_b85ee9d9.pdf',
    issuer: 'Deloitte · Forage',
    date: 'Nov 16, 2026',
  },
  {
    id: 'deloitte-cyber-simulation',
    name: 'Cyber Job Simulation — Deloitte (Forage)',
    imageUrl: '/assets/certificates/deloitte-cyber-simulation.png',
    pdfUrl: '/assets/aistudio/Deloitte_Cyber_Simulation_27b8c949.pdf',
    issuer: 'Deloitte · Forage',
    date: 'Nov 14, 2026',
  },
  {
    id: 'addition-internship',
    name: 'Data Science Intern Certificate — Addition Consulting Service Pvt Ltd',
    imageUrl: '/assets/certificates/addition-internship.png',
    pdfUrl: '/assets/aistudio/ADDITION_Internship_certificate_9cfd1562.pdf',
    issuer: 'Addition Consulting Service Pvt Ltd',
    date: 'May 2025 – Jul 2025',
  },
];

export const ADDITIONAL_RESUME_CERTIFICATIONS = [
  'Google Cloud Engineering (GCCF)',
  'Data Visualization — NASSCOM',
];
