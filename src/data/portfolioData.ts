export interface ProjectItem {
  id: 'sliver' | 'stockout' | 'financial';
  title: string;
  category: 'Industrial' | 'Machine Learning' | 'Mathematics';
  statusLabel: string;
  summary: string;
  fullDescription: string;
  algorithmOrMethod?: string;
  features: string[];
  technologies: string[];
  githubUrl?: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  summary: string;
  items: {
    name: string;
    context: string;
  }[];
}

export interface JourneyStep {
  step: string;
  title: string;
  context: string;
  description: string;
}

export const PERSONAL_INFO = {
  fullName: 'Intezar Mehdi',
  initials: 'IM',
  rotatingTitles: [
    'Data Analyst',
    'AI/ML Developer',
    'Mathematics Student',
    'Python Developer',
  ],
  heroIntro:
    'I am a BS Mathematics student with a strong interest in Data Analytics, Artificial Intelligence, Machine Learning, and Python development. I enjoy transforming data into meaningful insights and developing technology-driven solutions for real-world industrial challenges.',
  aboutParagraphs: [
    'I am Intezar Mehdi, a BS Mathematics student at Bahauddin Zakariya University, Multan, from the CASPAM Department. My academic background in mathematics has developed my analytical thinking, problem-solving abilities, and interest in data-driven technologies.',
    'I am passionate about Data Analytics, Artificial Intelligence, Machine Learning, and Python development. I also have industrial exposure through my internship at Mahmood Group of Industries, Masood Spinning Mill, Kabirwala, where I explored practical industrial processes and technology-based solutions.',
  ],
  photoPath: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_8.02.55_PM_25140a3f.jpeg',
  education: {
    degree: 'Bachelor of Science in Mathematics (BS Mathematics)',
    department: 'CASPAM (Centre for Advanced Studies in Pure and Applied Mathematics)',
    university: 'Bahauddin Zakariya University (BZU), Multan, Pakistan',
  },
  experience: {
    organization: 'Mahmood Group of Industries',
    company: 'Masood Spinning Mill',
    location: 'Kabirwala, Pakistan',
    role: 'Industrial Intern',
    description:
      'Completed industrial internship at Masood Spinning Mill, Mahmood Group of Industries, gaining practical exposure to textile manufacturing operations, production processes, industrial data analysis, and technology-driven problem-solving.',
    exposures: [
      'Carding Department',
      'Breaker and Finisher',
      'Simplex Department',
      'Production Monitoring',
      'Industrial Data Analysis',
      'ERP and Industrial Systems',
      'Process Efficiency',
    ],
  },
  contact: {
    email: 'ims558429@gmail.com',
    mobile: '03287088212',
    linkedin: 'https://www.linkedin.com/in/intezar-mehdi-1829b5430/',
  },
};

export const ABOUT_INFO_CARDS = [
  {
    label: 'Education',
    title: 'BS Mathematics',
    detail: 'Quantitative foundations, analytical reasoning, and mathematical modeling.',
  },
  {
    label: 'Department',
    title: 'CASPAM',
    detail: 'Bahauddin Zakariya University (BZU), Multan, Pakistan.',
  },
  {
    label: 'Industry Experience',
    title: 'Mahmood Group',
    detail: 'Industrial internship at Masood Spinning Mill, Kabirwala.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sliver',
    title: 'Digital Sliver Monitoring System',
    category: 'Industrial',
    statusLabel: 'Completed Industrial Solution',
    summary:
      'A digital monitoring solution developed to improve the traditional manual sliver quality recording process in the textile industry.',
    fullDescription:
      'Designed and built during industrial exposure to replace manual paper-based sliver weight logging across spinning mill stages. The system captures sample weights digitally across departments, automates CV% and Grain% calculations, and visualizes quality consistency for production teams.',
    algorithmOrMethod: 'Statistical Process Control · CV% & Grain% Computation',
    features: [
      'Digital sample weight recording',
      'Card, Breaker, Finisher, and Simplex department monitoring',
      'Average weight calculations',
      'CV% and Grain% calculations',
      'Data visualization and graphical analysis',
      'Production quality monitoring',
    ],
    technologies: ['JavaScript', 'Data Analysis', 'Digital Data Management'],
  },
  {
    id: 'stockout',
    title: 'Stockout Risk Prediction',
    category: 'Machine Learning',
    statusLabel: 'Completed ML Project',
    summary:
      'A Machine Learning project designed to predict the risk of inventory stockouts using historical inventory-related data.',
    fullDescription:
      'Applies supervised classification on historical inventory and demand signals to identify items at risk of depletion before stockouts disrupt operations. Structured around reproducible preprocessing, feature importance analysis, and evaluation.',
    algorithmOrMethod: 'Random Forest Classifier',
    features: [
      'Data preprocessing',
      'Feature analysis',
      'Machine Learning model training',
      'Stockout risk classification',
      'Prediction and evaluation',
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Random Forest'],
  },
  {
    id: 'financial',
    title: 'Financial Mathematics & Portfolio Risk Modeling',
    category: 'Mathematics',
    statusLabel: 'Academic & Ongoing Research',
    summary:
      'Quantitative analysis and financial mathematics work exploring financial scenario simulation, mathematical modeling, and risk analysis.',
    fullDescription:
      'Applies core mathematical methods—probability theory, stochastic drift modeling, and variance analysis—to evaluate portfolio trajectories under varying return and volatility assumptions. Completed core analytical simulation models with ongoing extensions in multi-asset risk optimization.',
    algorithmOrMethod: 'Stochastic Scenario Simulation · Variance & Risk Analysis',
    features: [
      'Completed mathematical modeling of return and volatility trajectories',
      'Completed scenario simulation for downside confidence bands',
      'Statistical evaluation of return-to-risk trade-offs',
      'Ongoing extension toward multi-factor portfolio allocation',
    ],
    technologies: ['Mathematical Modeling', 'Probability', 'Python', 'Quantitative Analysis'],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    name: 'Programming',
    summary: 'Core languages used for analytical scripting, automation, and web-based industrial tools.',
    items: [
      { name: 'Python', context: 'Data pipelines, ML modeling & scripting' },
      { name: 'JavaScript', context: 'Interactive monitoring tools & web UI' },
    ],
  },
  {
    id: 'analytics',
    name: 'Data Analytics',
    summary: 'Transforming raw operational and business datasets into structured, actionable insights.',
    items: [
      { name: 'Data Analysis', context: 'Exploratory & industrial quality metrics' },
      { name: 'Data Visualization', context: 'Trend charts & executive reporting' },
      { name: 'Microsoft Excel', context: 'Structured sheets & operational modeling' },
      { name: 'Power BI', context: 'Interactive analytical dashboards' },
      { name: 'SQL', context: 'Relational querying & data extraction' },
    ],
  },
  {
    id: 'ai',
    name: 'Artificial Intelligence',
    summary: 'Supervised learning workflows, feature preparation, and predictive automation.',
    items: [
      { name: 'Machine Learning', context: 'Supervised classification & evaluation' },
      { name: 'Random Forest', context: 'Ensemble decision-tree modeling' },
      { name: 'Data Preprocessing', context: 'Cleaning, scaling & feature readiness' },
      { name: 'Predictive Analytics', context: 'Forecasting operational risk' },
      { name: 'AI Automation', context: 'Streamlining repetitive analytical workflows' },
    ],
  },
  {
    id: 'mathematics',
    name: 'Mathematics',
    summary: 'Rigorous CASPAM academic training applied to real-world quantitative problems.',
    items: [
      { name: 'Statistical Analysis', context: 'Dispersion, CV% & variance diagnostics' },
      { name: 'Mathematical Modeling', context: 'Formulating real systems analytically' },
      { name: 'Probability', context: 'Risk distributions & uncertainty analysis' },
      { name: 'Quantitative Analysis', context: 'Financial & operational modeling' },
    ],
  },
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    step: '01',
    title: 'Mathematics Education',
    context: 'CASPAM · BZU Multan',
    description:
      'Built a rigorous foundation in pure and applied mathematics, developing structured analytical thinking and quantitative problem-solving.',
  },
  {
    step: '02',
    title: 'Learning Python & Data Analytics',
    context: 'Programming & Data Foundations',
    description:
      'Translated mathematical concepts into code using Python, SQL, Excel, and Power BI to clean, analyze, and visualize datasets.',
  },
  {
    step: '03',
    title: 'Exploring AI & Machine Learning',
    context: 'Predictive Modeling',
    description:
      'Progressed into supervised Machine Learning, studying data preprocessing, Random Forest classification, and model evaluation.',
  },
  {
    step: '04',
    title: 'Industrial Internship at Mahmood Group',
    context: 'Masood Spinning Mill · Kabirwala',
    description:
      'Gained firsthand exposure to textile manufacturing workflows across Carding, Breaker & Finisher, Simplex, and ERP systems.',
  },
  {
    step: '05',
    title: 'Digital Sliver Monitoring System',
    context: 'Applied Industrial Software',
    description:
      'Developed a digital quality monitoring solution replacing manual sliver recording with automated CV%, Grain%, and trend charts.',
  },
  {
    step: '06',
    title: 'Working on Machine Learning Projects',
    context: 'Stockout Risk & Quantitative Research',
    description:
      'Continuing to build applied ML models such as Stockout Risk Prediction alongside quantitative financial mathematics modeling.',
  },
];

export const HIGHLIGHTS = [
  {
    title: 'BS Mathematics Academic Background',
    category: 'Academic Foundation',
    description:
      'Studying Bachelor of Science in Mathematics at CASPAM, Bahauddin Zakariya University (BZU), Multan.',
  },
  {
    title: 'Industrial Internship Experience',
    category: 'Manufacturing & Operations',
    description:
      'Completed hands-on industrial internship at Masood Spinning Mill, Mahmood Group of Industries in Kabirwala.',
  },
  {
    title: 'Digital Industrial Project Experience',
    category: 'Production Monitoring',
    description:
      'Built the Digital Sliver Monitoring System to modernize textile sliver quality tracking and statistical calculations.',
  },
  {
    title: 'Machine Learning Project Experience',
    category: 'Predictive Modeling',
    description:
      'Developed Stockout Risk Prediction using Python, Pandas, Scikit-learn, and Random Forest classification.',
  },
  {
    title: 'LinkedIn Professional Networking',
    category: 'Professional Presence',
    description:
      'Actively sharing technical growth, academic progress, and industry insights with the data and engineering community.',
  },
];
