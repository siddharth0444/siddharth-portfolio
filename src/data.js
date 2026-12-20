export const links = {
  github: 'https://github.com/siddharth0444',
  linkedin: 'https://www.linkedin.com/in/siddharthrajak',
  email: 'devrajak22@gmail.com',
}

export const navItems = [
  { label: 'Home', href: '#top', icon: '★' },
  { label: 'About', href: '#about', icon: '●' },
  { label: 'Projects', href: '#projects', icon: '▦' },
  { label: 'Experience', href: '#experience', icon: '▲' },
  { label: 'Education', href: '#education', icon: '✎' },
  { label: 'Contact', href: '#contact', icon: '◆' },
]

export const projects = [
  {
    id: 'credit-risk',
    status: 'Completed',
    title: 'Credit Risk Scorer',
    tagline:
      'Predicts which credit card customers will miss next month’s payment, explains every score, and sets the flag threshold by what each mistake costs. Built on 30,000 real customers.',
    metrics: ['ROC-AUC 0.780', '27% lower cost', '72% of defaulters caught'],
    stack: ['Python', 'scikit-learn', 'Pandas', 'Streamlit', 'pytest'],
    visual: 'bank',
    code: 'https://github.com/siddharth0444/credit-risk-scorer',
    demo: 'https://credit-risk-scorer-h3p79hjdzkyvnondvpcp95.streamlit.app/',
    theme: 'dark',
  },
  {
    id: 'air-quality',
    status: 'Completed',
    title: 'India Air Quality',
    tagline:
      'Did the 2020 lockdown really clean India’s air? A difference-in-differences study of 26 cities that corrects for pre-existing trends instead of a naive before-and-after.',
    metrics: ['NO₂ −39%', 'PM2.5 −33%', 'Robust to 6 alt. specs'],
    stack: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'pytest'],
    visual: 'city',
    code: 'https://github.com/siddharth0444/india-air-quality-analysis',
    theme: 'yellow',
  },
  {
    id: 'deckhand',
    status: 'Working prototype',
    title: 'Deckhand',
    tagline:
      'An AI agent you text from your iPhone to get things done on your Mac. Claude plans the steps, and anything risky waits until you tap Approve.',
    metrics: ['Human in the loop', 'One-folder file access', '26 tests'],
    stack: ['TypeScript', 'React Native', 'Electron', 'WebSockets', 'Claude API'],
    visual: 'deckhand',
    code: 'https://github.com/siddharth0444/deckhand',
    theme: 'mint',
  },
  {
    id: 'supportiq',
    status: 'MVP in progress',
    title: 'SupportIQ',
    tagline:
      'Reads support tickets, predicts their intent and sentiment, and flags the urgent ones for triage, served through FastAPI and a Streamlit dashboard.',
    metrics: ['TF-IDF + LogReg', 'Batch CSV API', 'CI passing'],
    stack: ['Python', 'scikit-learn', 'FastAPI', 'Streamlit', 'Plotly'],
    visual: 'tickets',
    note: 'Trained on synthetic demo data for now. A human-labelled benchmark is next.',
    code: 'https://github.com/siddharth0444/supportiq-customer-support-intelligence',
    theme: 'blue',
  },
]

export const moreBuilds = [
  {
    title: 'House Price Prediction',
    text: 'Four models compared on 20,640 California housing blocks. Random Forest came out best, with an R² of 0.80.',
    code: 'https://github.com/siddharth0444/house-price-prediction',
  },
  {
    title: 'KBC Quiz Game',
    text: 'A terminal quiz with a 50:50, an audience poll and safe prizes, tested on every push.',
    code: 'https://github.com/siddharth0444/millionaire-game-python',
  },
  {
    title: 'Python Calculator',
    text: 'My first Python project, now with tests, history and one-line use from the terminal.',
    code: 'https://github.com/siddharth0444/Python-Calculator',
  },
]

export const skills = [
  { name: 'Python & SQL', icon: '🐍', color: 'yellow' },
  { name: 'Pandas & NumPy', icon: '🐼', color: 'green' },
  { name: 'scikit-learn', icon: '🧠', color: 'pink' },
  { name: 'Statistics & causal inference', icon: '📊', color: 'blue', dark: true },
  { name: 'NLP (TF-IDF)', icon: '💬', color: 'mint' },
  { name: 'FastAPI & Streamlit', icon: '⚡', color: 'yellow' },
  { name: 'AI agents & TypeScript', icon: '🤖', color: 'blue', dark: true },
  { name: 'Testing & CI', icon: '✅', color: 'green' },
]

export const experience = [
  {
    role: 'Data Science Intern',
    company: 'Cognifyz IT Solutions Pvt. Ltd.',
    type: 'Full-time',
    place: 'Remote',
    dates: 'Aug 2026 – Nov 2026',
    color: 'green',
    summary: 'Supported data-driven projects from raw data to insights.',
    points: [
      'Collected, cleaned and prepared datasets using Python, Pandas and NumPy.',
      'Performed exploratory data analysis to find patterns, trends and useful insights.',
      'Applied machine learning techniques to analyze data and evaluate model performance.',
      'Presented findings clearly and used Git to keep work organized.',
    ],
    skills: ['Python', 'Pandas', 'NumPy', 'Data Analysis', 'Data Cleaning', 'Machine Learning'],
  },
  {
    role: 'Data Science Intern',
    company: 'Upflairs Pvt Ltd',
    type: 'Internship',
    place: 'Kota, Rajasthan',
    dates: 'Jul 2024 – Aug 2024',
    color: 'blue',
    points: [
      'Worked on data science projects, cleaning and preprocessing raw data to improve its integrity.',
      'Ran exploratory data analysis (EDA) to surface insights and trends.',
    ],
  },
  {
    role: 'Web Development Intern',
    company: 'Upflairs Pvt Ltd',
    type: 'Internship',
    place: 'Jaipur, Rajasthan',
    dates: 'Aug 2023 – Sep 2023',
    color: 'pink',
    points: [
      'Built and designed web pages with HTML, CSS and JavaScript, with a focus on responsive design and debugging.',
    ],
  },
]

export const education = {
  degree: 'BTech',
  field: 'Computer Science and Engineering',
  school: 'Jaipur Engineering College and Research Centre (JECRC)',
  place: 'Jaipur, Rajasthan',
  years: '2022 – 2026',
}

export const certifications = [
  {
    issuer: 'NVIDIA',
    title: 'Introduction to Networking',
    date: 'Dec 2026',
    color: 'green',
  },
  {
    issuer: 'Oracle',
    title: 'OCI Certified Foundations Associate: Agentic AI',
    date: 'Nov 2026',
    color: 'red',
  },
  {
    issuer: 'EY · Microsoft',
    title: 'AI Skills Passport',
    date: 'Nov 2026',
    color: 'yellow',
  },
  {
    issuer: 'Tata Group · Forage',
    title: 'Data Visualisation: Empowering Business with Effective Insights',
    date: 'Nov 2026',
    color: 'blue',
  },
  {
    issuer: 'Tata Group · Forage',
    title: 'GenAI Powered Data Analytics Job Simulation',
    date: 'Nov 2026',
    color: 'blue',
  },
  {
    issuer: 'McKinsey.org',
    title: 'Forward Program: problem solving, communication and digital skills',
    date: 'Dec 2025',
    color: 'green',
  },
  {
    issuer: 'Oracle',
    title: 'OCI 2025 Certified Data Science Professional',
    date: 'Sep 2025',
    color: 'red',
  },
  {
    issuer: 'Oracle',
    title: 'OCI 2025 Certified Generative AI Professional',
    date: 'Sep 2025',
    color: 'red',
  },
  {
    issuer: 'Oracle',
    title: 'OCI 2025 Certified AI Foundations Associate',
    date: 'Aug 2025',
    color: 'red',
  },
  {
    issuer: 'IBM SkillsBuild',
    title: 'Machine Learning for Data Science Projects',
    date: 'Jul 2025',
    color: 'blue',
    verify: 'https://www.credly.com/badges/7d33fb5d-3f29-4bfd-903e-f510fd41137f',
  },
]
