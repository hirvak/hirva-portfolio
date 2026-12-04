export type ProjectIconKey =
  | 'layers'
  | 'cpu'
  | 'database'
  | 'camera'
  | 'clipboard'
  | 'message';

export interface ProjectOverride {
  repo: string;
  featured?: boolean;
  title?: string;
  blurb?: string;
  category?: string;
  icon?: ProjectIconKey;
  keyHighlight?: string;
  liveUrl?: string;
  hidden?: boolean;
}

export const projectsConfig: ProjectOverride[] = [
  {
    repo: 'TransitOps',
    featured: true,
    title: 'TransitOps',
    category: 'Backend & Logistics',
    icon: 'layers',
    keyHighlight:
      'Fleet tracking system managing vehicle status, fuel logs, and maintenance alerts.',
  },
  {
    repo: 'Top-50-Indian-Companies-ML',
    featured: true,
    title: 'Top-50 Indian Companies ML',
    category: 'Data Science & Analytics',
    icon: 'cpu',
    keyHighlight:
      'Exploratory data analysis predicting valuation metrics and revenue trends.',
  },
  {
    repo: 'Titanic-API',
    featured: true,
    title: 'Titanic API',
    blurb: 'Python REST API serving survival predictions with FastAPI and Scikit-learn.',
    category: 'ML Serving API',
    icon: 'database',
    keyHighlight:
      'FastAPI microservice serving trained survival-prediction model.',
  },
  {
    repo: 'food-calories-prediction',
    featured: true,
    title: 'NutriLens (Food Calories Prediction)',
    blurb:
      'Food recognition and calorie estimation with FastAPI, YOLOv8, and PostgreSQL.',
    category: 'AI/ML · Computer Vision',
    icon: 'camera',
    keyHighlight:
      'Food recognition and calorie estimation with FastAPI, YOLOv8 and PostgreSQL.',
  },
  {
    repo: 'Campus-Complaint-Portal',
    featured: true,
    title: 'Campus Complaint Portal',
    category: 'Backend & Full-Stack',
    icon: 'clipboard',
    keyHighlight:
      'Centralised reporting, tracking, assignment and resolution of campus issues.',
  },
  {
    repo: 'imdb-sentiment-analysis-simplernn',
    featured: true,
    title: 'IMDB Sentiment Analysis',
    category: 'Deep Learning · NLP',
    icon: 'message',
    keyHighlight:
      'Simple RNN sentiment model with an interactive Streamlit app for real-time predictions.',
  },
  {
    repo: 'hirvak',
    hidden: true,
  },
];
