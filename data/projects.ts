import { Project, ResearchItem } from '@/types';

export const projects: Project[] = [
  {
    id: '5',
    title: 'Multilingual RAG Assistant — Konkani Case Study',
    description:
      'Built a RAG prototype combining hybrid ChromaDB dense retrieval and BM25 sparse search over 58 scholarship scheme entries from the myScheme portal, served via FastAPI. Designed a stage-isolated evaluation framework to diagnose failure points and authored a research manuscript on the architecture.',
    tags: ['Python', 'FastAPI', 'ChromaDB', 'BM25', 'RAG', 'Evaluation'],
    category: 'Generative AI / RAG',
    featured: true,
    highlights: ['Hybrid BM25 + dense retrieval', '58 myScheme entries', 'Stage-isolated evaluation'],
  },
  {
    id: '1',
    title: 'AI-Powered Student Performance Prediction',
    description:
      'Built a supervised ML model predicting student grade class from quiz, assignment, and exam scores across 486 records. Owned the full workflow — data cleaning, EDA, model training, and evaluation — and deployed it as an interactive Streamlit web app.',
    image: '/images/projects/student-prediction.png',
    tags: ['Python', 'Scikit-learn', 'Streamlit', 'EDA', 'Data Analytics'],
    category: 'Machine Learning',
    githubUrl: 'https://github.com/Athar1107/AI-Powered-Student-Performance-Prediction-Model',
    liveUrl: 'https://ai-powered-student-performance-dvju.onrender.com/',
    featured: true,
    highlights: ['486 student records', 'End-to-end EDA & ML pipeline', 'Streamlit deployment'],
  },
  {
    id: '4',
    title: 'Twitter Sentiment Analysis',
    description:
      'Cleaned 31,962 labelled tweets (removing handles and noise) and trained a Logistic Regression classifier, reaching an F1 score of 0.56 on the positive class after tuning the decision threshold.',
    image: '/images/projects/twitter.png',
    tags: ['Python', 'Scikit-learn', 'Logistic Regression', 'NLP', 'F1 Evaluation'],
    category: 'Natural Language Processing',
    githubUrl: 'https://github.com/Athar1107/twitter_sentiment_analysis',
    liveUrl: 'https://github.com/Athar1107/twitter_sentiment_analysis',
    featured: true,
    highlights: ['31,962 labelled tweets', '0.56 positive-class F1', 'Threshold tuning'],
  },
  {
    id: '2',
    title: 'AI-Powered Driver Drowsiness Detection System',
    description:
      'A real-time driver drowsiness detection system using computer vision and facial analysis to monitor alertness and help prevent fatigue-related accidents.',
    image: '/images/projects/Drowsiness-Detection-System.png',
    tags: ['Computer Vision', 'OpenCV', 'Python', 'Real-time Analysis'],
    category: 'Computer Vision',
    githubUrl: 'https://github.com/Athar1107/AI-Powered-Driver-Drowsiness-Detection-System',
    liveUrl: 'https://ai-driver-frontend.onrender.com/',
    featured: true,
  },
];

export const researchItems: ResearchItem[] = [
  {
    id: 'r1',
    title:
      'Hybrid Attention-Based Deep Learning Framework for Explainable Brain Tumor Classification Using Multi-Sequence MRI Images',
    venue: 'Presented at COMPUTINCOM 2026, Pune',
    summary:
      'Designed an explainable hybrid attention-based deep learning model for brain tumor classification from multi-sequence MRI scans.',
    tags: ['Python', 'Deep Learning', 'Explainable AI', 'Medical Imaging'],
  },
];
