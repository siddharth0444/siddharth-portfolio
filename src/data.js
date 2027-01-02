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
    id: 'deckhand',
    status: 'Working prototype',
    title: 'Deckhand',
    tagline:
      'An AI agent you text from your iPhone to get things done on your Mac. Claude plans the steps, and anything risky waits until you tap Approve.',
    metrics: ['7 tools', 'Asks before risky steps', '40 tests'],
    tests: 40,
    stack: ['TypeScript', 'React Native', 'Electron', 'WebSockets', 'Claude API'],
    visual: 'deckhand',
    code: 'https://github.com/siddharth0444/deckhand',
    theme: 'mint',
  },
  {
    id: 'shop',
    status: 'Live',
    title: 'Our Strange Town',
    tagline:
      'The website and online shop for my story channel. The server sets the price, checks every payment with Razorpay and signs every download link, all without a database.',
    metrics: ['Real payments', 'Signed 30-day links', '27 tests'],
    tests: 27,
    stack: ['JavaScript', 'Node.js', 'Netlify Functions', 'Razorpay', 'CSS'],
    visual: 'checkout',
    demo: 'https://ourstrangetown.com',
    demoLabel: 'Visit the site',
    theme: 'yellow',
  },
  {
    id: 'credit-risk',
    status: 'Live',
    title: 'Credit Risk Scorer',
    tagline:
      'A machine learning web app that predicts which credit card customers will miss next month’s payment, and explains every score. The trained model runs in your browser, with no server.',
    metrics: ['ROC-AUC 0.780', '27% lower cost', '72% of defaulters caught'],
    tests: 56,
    stack: ['Python', 'scikit-learn', 'JavaScript', 'Streamlit', 'pytest'],
    visual: 'bank',
    code: 'https://github.com/siddharth0444/credit-risk-scorer',
    demo: 'https://siddharth0444.github.io/credit-risk-scorer/',
    theme: 'dark',
  },
  {
    id: 'supportiq',
    status: 'MVP in progress',
    title: 'SupportIQ',
    tagline:
      'An API and dashboard that read support tickets, predict their intent and sentiment, and flag the urgent ones for triage.',
    metrics: ['FastAPI + Docker', 'Batch CSV API', '10 tests'],
    tests: 10,
    stack: ['Python', 'FastAPI', 'scikit-learn', 'Streamlit', 'Docker'],
    visual: 'tickets',
    note: 'Trained on synthetic demo data for now. A human-labelled benchmark is next.',
    code: 'https://github.com/siddharth0444/supportiq-customer-support-intelligence',
    theme: 'blue',
  },
  {
    id: 'air-quality',
    status: 'Completed',
    title: 'India Air Quality',
    tagline:
      'Did the 2020 lockdown really clean India’s air? A difference-in-differences study of 26 cities that corrects for pre-existing trends instead of a naive before-and-after.',
    metrics: ['NO₂ −39%', 'PM2.5 −33%', '23 tests'],
    tests: 23,
    stack: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'pytest'],
    visual: 'city',
    code: 'https://github.com/siddharth0444/india-air-quality-analysis',
    theme: 'pink',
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
  { name: 'React & TypeScript', icon: '⚛️', color: 'blue', dark: true },
  { name: 'Node.js & REST APIs', icon: '🟢', color: 'green' },
  { name: 'AI agents & tool calling', icon: '🤖', color: 'pink' },
  { name: 'React Native & Electron', icon: '📱', color: 'yellow' },
  { name: 'Python & FastAPI', icon: '🐍', color: 'mint' },
  { name: 'Payments & webhooks', icon: '💳', color: 'yellow' },
  { name: 'scikit-learn & NLP', icon: '🧠', color: 'blue', dark: true },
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
