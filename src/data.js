export const profile = {
  name: 'Gautham Krishna R.',
  email: 'gauthamkrishnar6@gmail.com',
  location: 'Kottayam, Kerala, India',
  github: 'https://github.com/minionxy',
  githubUser: 'minionxy',
  hiddenRepositories: ['daamu', 'damuu'],
  linkedin: 'https://www.linkedin.com/in/gauthamkrishnar2210/',
  resume: 'gauthamresume.pdf',
};

export const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export { projects } from './projects';

export const skills = [
  { title: 'Programming languages', icon: 'python', items: ['Python', 'Java', 'C', 'C++', 'PHP', 'JavaScript'] },
  { title: 'Artificial intelligence & ML', icon: 'tensorflow', items: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'CNN', 'YOLO', 'Natural Language Processing', 'Prompt Engineering'] },
  { title: 'Front-end development', icon: 'react', items: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Bootstrap'] },
  { title: 'Back-end development', icon: 'flask', items: ['Python Flask', 'Node.js', 'Express.js', 'PHP', 'REST APIs'] },
  { title: 'Databases', icon: 'mysql', items: ['SQL', 'MySQL', 'MongoDB', 'SQLite'] },
  { title: 'Data science & analytics', icon: 'numpy', items: ['NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn', 'Data Preprocessing', 'Feature Extraction'] },
  { title: 'IoT & embedded systems', icon: 'arduino', items: ['ESP32', 'Arduino IDE', 'Sensor Integration', 'Real-Time Data Processing'] },
  { title: 'AI data annotation', icon: 'opencv', items: ['Image Annotation', 'Bounding Boxes', 'Data Labeling', 'Classification', 'Annotation Quality Assurance'] },
  { title: 'Tools & technologies', icon: 'git', items: ['Git', 'GitHub', 'VS Code', 'Google Colab', 'Jupyter Notebook', 'Roboflow', 'Microsoft Azure'] },
  { title: 'Deployment & hosting', icon: 'github', items: ['GitHub Pages', 'Netlify'] },
  { title: 'Core competencies', icon: 'javascript', items: ['Data Structures & Algorithms', 'Object-Oriented Programming', 'Software Development', 'Debugging', 'Problem-Solving'] },
];

export const education = [
  { degree: 'Master of Computer Applications', institution: 'FISAT, Angamaly', period: '2024 — 2026', result: 'CGPA 8.24', label: 'MCA' },
  { degree: 'Bachelor of Computer Applications', institution: 'BVM Holy Cross College, Cherpunkal', period: '2021 — 2024', result: 'CGPA 7.58', label: 'BCA' },
];

export const certifications = [
  { title: 'Database Management Systems', issuer: 'NPTEL', date: '2025' },
  { title: 'Cloud Computing', issuer: 'NPTEL' },
  { title: 'MERN Stack Development Bootcamp', issuer: 'FISAT' },
  { title: 'Machine Learning Workshop', issuer: 'Workshop' },
];

export const achievements = [
  { title: 'Best Programmer', detail: 'MERN Stack Development Bootcamp · FISAT' },
  { title: 'Software Development Cell', detail: 'Active member · FISAT' },
  { title: 'Class Representative', detail: 'Elected in third year · BVM Holy Cross College' },
];
