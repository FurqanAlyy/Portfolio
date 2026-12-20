export const projects = [
  {
    id: 'enclave',
    name: 'Enclave',
    summary: 'Search PDFs and scanned images by keyword or meaning, then ask questions and follow citations back to the evidence in your documents.',
    description: 'Extract text with OCR, classify documents, and review fields in a private library or a temporary one-hour guest workspace. Gemini receives selected evidence only when you ask a question.',
    techStack: ['React', 'TypeScript', 'FastAPI', 'Python', 'Vite', 'Tailwind CSS', 'MongoDB Atlas', 'GridFS'],
    github: 'https://github.com/FurqanAlyy/enclave',
    live: 'https://enclave-six-red.vercel.app',
    featured: true,
  },
  {
    id: 'prospectiq',
    name: 'ProspectIQ',
    summary: 'Define your ideal customer and discover companies that fit. ProspectIQ researches their websites, scores each match against cited evidence, and flags criteria it cannot verify.',
    description: 'Olostep powers discovery and follow-up research. ProspectIQ checks source excerpts, surfaces opportunity signals, and uses Gemini to draft personalized outreach for confirmed matches. You decide what to send.',
    techStack: ['Next.js', 'Olostep', 'Gemini', 'TypeScript', 'MongoDB'],
    github: 'https://github.com/FurqanAlyy/ProspectIQ-Autonomous-B2B-Lead-Generation-Opportunity-Intelligence-Platform',
    live: null,
    featured: true,
  },
  {
    id: 1,
    name: 'Prepify AI',
    fullName: 'InterviewMaster — AI-Powered Interview Preparation Platform',
    description:
      "Full-stack MERN application that leverages Google Gemini API to generate role-specific interview questions tailored to each user's uploaded resume and target job description. Includes resume-to-job matching, skill gap analysis, analytics dashboard, and secure JWT authentication.",
    techStack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Google Gemini API', 'JWT', 'Tailwind CSS'],
    github: 'https://github.com/FurqanAlyy/Prepify-AI',
    live: null,
    featured: true,
    summary: 'Turn a résumé and a job description into role-specific interview practice. Prepify identifies skill gaps and generates questions tailored to the position.',
    gradient: 'from-violet-500 to-indigo-600',
  },

  {
    id: 2,
    name: 'Orbit CRM',
    artwork: 'orbit',
    fullName: 'Orbit CRM — Modern Sales & Customer Relationship Management Platform',
    description:
      'Modern CRM platform for managing end-to-end sales workflows, including contacts, companies, leads, deals, tasks, and activities. Features an interactive sales pipeline, team workspaces, dashboards, reports, lead follow-up automation, and AI-powered assistance.',
    techStack: ['Next.js', 'TypeScript', 'MongoDB', 'Tailwind CSS', 'Google Gemini API'],
    github: 'https://github.com/FurqanAlyy/Orbit-CRM',
    live: null,
    featured: false,
    gradient: 'from-blue-500 to-indigo-600',
  },

  {
    id: 5,
    name: 'Network Anomaly Detection',
    artwork: 'signal',
    fullName: 'Network Anomaly Detection — ML-Based Intrusion Detection',
    description:
      'Machine learning system for detecting and classifying anomalous network activity using the NSL-KDD dataset. Implements Random Forest for binary and multi-class intrusion classification with data preprocessing, feature engineering, and model evaluation.',
    techStack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Random Forest', 'Matplotlib', 'Seaborn'],
    github: 'https://github.com/FurqanAlyy/network-anomaly-detection',
    live: null,
    featured: false,
    gradient: 'from-orange-500 to-red-600',
  },

  {
    id: 6,
    name: 'Enron Anomaly Detection',
    artwork: 'correspondence',
    fullName: 'Enron Anomaly Detection — Unsupervised Machine Learning',
    description:
      'Unsupervised machine learning project for identifying anomalous patterns in the Enron financial and email dataset. Applies One-Class SVM, Isolation Forest, and Local Outlier Factor to detect potential outliers across financial and email-related features.',
    techStack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'One-Class SVM', 'Isolation Forest', 'LOF'],
    github: 'https://github.com/FurqanAlyy/Enron-Anomaly-Detection',
    live: null,
    featured: false,
    gradient: 'from-fuchsia-500 to-purple-600',
  },

];