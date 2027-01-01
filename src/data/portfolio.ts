export const profile = {
  name: 'Fakar Uddin',
  title: 'Computer Science & Engineering Student',
  location: 'Assam, India',
  github: 'https://github.com/fakar2419',
  linkedin: 'https://www.linkedin.com/in/fakar-uddin-a99597313/',
  graduation: '2027',
  cgpa: '7.56',
  college: 'Assam Engineering College',
  degree: 'B.Tech in Computer Science & Engineering',
  studyPeriod: '2023–2027',
}

export const skillGroups = [
  {
    title: 'Programming',
    summary: 'The tools I reach for to shape an idea into something useful.',
    skills: ['Python', 'C', 'Java', 'SQL'],
  },
  {
    title: 'Data analytics',
    summary: 'Turning untidy data into clear, decision-ready insights.',
    skills: ['Pandas', 'NumPy', 'Excel', 'Power BI', 'Data Cleaning', 'Data Visualization', 'Exploratory Data Analysis'],
  },
  {
    title: 'Machine learning & AI',
    summary: 'Exploring practical models, trustworthy inputs, and measurable outcomes.',
    skills: ['Machine Learning', 'Predictive Modelling', 'Data Preprocessing', 'Feature Engineering', 'Model Evaluation', 'SHAP', 'Prophet'],
  },
  {
    title: 'Web development',
    summary: 'Building responsive interfaces and connecting them to useful services.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'REST APIs', 'Streamlit'],
  },
  {
    title: 'Databases',
    summary: 'Working with relational data and the queries behind it.',
    skills: ['MySQL', 'SQL Queries', 'Joins', 'Subqueries', 'Window Functions', 'Database Management'],
  },
  {
    title: 'Developer tools',
    summary: 'A practical toolkit for collaboration, testing, and delivery.',
    skills: ['Git', 'GitHub', 'Docker', 'Linux', 'Postman', 'VS Code'],
  },
]

export const experiences = [
  {
    role: 'AI/ML Intern',
    organization: 'NIELIT Guwahati',
    kind: 'AI/ML Engineering Internship',
    date: 'Dates to be added',
    description: 'Worked on an AI/ML-oriented project focused on analysing disease-related risks using daily lifestyle and activity information. Gained practical exposure to data preprocessing, exploratory analysis, machine learning concepts, and predictive modelling.',
    tags: ['Data preprocessing', 'Exploratory analysis', 'Predictive modelling'],
  },
  {
    role: 'Web Development Intern / Industrial Trainee',
    organization: 'AMTRON, Guwahati',
    kind: 'Industrial training',
    date: 'Dates to be added',
    description: 'Gained industrial exposure to web application development, project structure, frontend and backend workflows, API-related debugging, and software project management practices. Learned how development teams organise, manage, and troubleshoot web applications.',
    tags: ['Web workflows', 'API debugging', 'Project structure'],
  },
  {
    role: 'Field Data Research Intern',
    organization: 'Sunbari / Chunbari area, Baksa, Assam',
    kind: 'Field research',
    date: 'Dates to be added',
    description: 'Participated in field-level data collection and research activities. Gained practical experience in collecting, organising, and analysing field data while understanding real-world data collection challenges.',
    tags: ['Field data', 'Research', 'Data organisation'],
  },
]

export const projects = [
  {
    number: '01',
    title: 'GPS Spoofing Detection & Resilient Drone Navigation',
    category: 'Robotics · Embedded systems · Autonomous navigation',
    description: 'A drone navigation security system in development, designed to detect GPS spoofing and improve navigation reliability through layered monitoring and sensor validation.',
    status: 'In development',
    accent: 'blue',
    technologies: ['Python', 'C/C++', 'ROS 2', 'PX4', 'Gazebo', 'MAVLink', 'ESP32', 'FastAPI', 'React', 'Matplotlib'],
    features: ['GPS anomaly and spoofing detection', 'Sudden position-jump and gradual velocity-drift checks', 'IMU validation and sensor cross-verification', 'Fail-safe and Return-to-Home evaluation', 'Real-time telemetry monitoring dashboard'],
    repository: '',
    demo: '',
  },
  {
    number: '02',
    title: 'Performance-Based Appraisal System',
    category: 'Full-stack web development',
    description: 'A web-based PBAS portal designed to streamline faculty appraisal submissions and multi-level institutional verification.',
    status: 'Project',
    accent: 'violet',
    technologies: ['React.js', 'JavaScript', 'REST APIs', 'Database'],
    features: ['Faculty appraisal submission', 'HOD and principal review workflows', 'Expert-level final verification', 'Approval and rejection flow', 'Database-backed record management and reusable React components'],
    repository: '',
    demo: '',
  },
  {
    number: '03',
    title: 'E-Commerce Data Analytics Pipeline',
    category: 'Data analytics · Python · SQL',
    description: 'An individual analytics pipeline using approximately 20,000 e-commerce records to clean, structure, process, and analyse transactional data.',
    status: 'Project',
    accent: 'mint',
    technologies: ['Python', 'Pandas', 'NumPy', 'MySQL', 'SQL'],
    features: ['Data cleaning and Python ETL workflow', 'SQL database integration', 'Customer purchasing behaviour analysis', 'Regular-customer and high-value purchase analysis', 'Seasonal product analysis'],
    repository: '',
    demo: '',
  },
  {
    number: '04',
    title: 'Disease Risk Prediction Based on Daily Activities',
    category: 'Machine learning · Predictive analytics',
    description: 'An exploration of machine learning techniques for analysing disease-related risks using daily habits and lifestyle information.',
    status: 'Project',
    accent: 'amber',
    technologies: ['Python', 'Pandas', 'NumPy', 'Machine Learning', 'Data Visualization'],
    features: ['Data preprocessing and lifestyle analysis', 'Feature-based risk analysis', 'Predictive modelling', 'Model evaluation'],
    repository: '',
    demo: '',
  },
]
