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

export const projects = [
  {
    slug: 'microorganism-detection',
    title: 'Microorganism Detection System',
    category: 'AI & ML', label: 'Computer vision · Water quality', year: '2025',
    image: 'media/microorganism.webp', imageAlt: 'Microorganism detection dashboard with water analysis and detection results',
    description: 'Turning microscopic water samples into useful insights with YOLOv7-powered detection and water quality analysis.',
    stack: ['Python', 'YOLOv7', 'Flask', 'React', 'Roboflow', 'SQLite', 'Bootstrap'],
    repo: 'https://github.com/minionxy/microorganismdetection',
    problem: 'Identifying microorganisms in microscopic water samples requires careful visual inspection. A consistent workflow can help researchers examine images and organize water quality findings.',
    objective: 'Build an image-based platform that detects and classifies microorganisms, supports digital Gram staining, and presents water assessment results in an accessible interface.',
    architecture: ['Microscopic image upload', 'Flask image-processing service', 'YOLOv7 inference', 'React results dashboard'],
    features: ['Image upload and microorganism detection', 'Digital Gram staining and classification', 'Water quality assessment and result presentation', 'Roboflow integration and model-training notebooks'],
    contributions: ['Checked predictions against labelled image data.', 'Tested the upload, inference, and results workflow.', 'Performed regression checks after model fine-tuning.'],
    challenges: 'The important engineering considerations are the consistency of labelled data, the connection between model inference and the interface, and preserving expected behavior after model changes.',
    outcome: 'An implemented academic project with a public codebase and a results dashboard. The repository documents the detection pipeline, model training, and water assessment features.',
    status: 'Academic project',
  },
  {
    slug: 'steth-ai', title: 'Steth.AI', category: 'AI & ML',
    label: 'AI + IoT · Connected health', year: '2025',
    image: 'media/steth-ai.webp', imageAlt: 'Steth.AI smart digital stethoscope application interface',
    description: 'A smart stethoscope research prototype connecting heart sound analysis, sensor readings, and a real-time dashboard.',
    stack: ['ESP32', 'MAX30102', 'Python', 'Flask', 'React', 'YAMNet', 'Embedded C'],
    repo: 'https://github.com/minionxy/StethAI',
    problem: 'Heart sounds and vital-sign readings are often captured through separate workflows. Connecting these signals with a software interface offers a way to explore more accessible cardiac screening tools.',
    objective: 'Integrate an ESP32 and MAX30102 sensors with machine learning to monitor heart rate and blood oxygen levels (SpO₂), and explore heart sound analysis in a research prototype.',
    architecture: ['ESP32 + MAX30102 sensors', 'Device-to-server data pipeline', 'Python / Flask + YAMNet analysis', 'React monitoring dashboard'],
    features: ['Heart rate and SpO₂ monitoring', 'Heart sound classification with YAMNet', 'ESP32 firmware and sensor integration', 'Web dashboard for readings and analysis'],
    contributions: ['Validated sensor readings.', 'Checked dashboard data for correctness.', 'Verified the ESP32-to-server data pipeline.'],
    challenges: 'This prototype brings together embedded hardware, sensor readings, audio classification, and a web interface. Validation focused on the correctness of readings and their passage from the device to the dashboard.',
    outcome: 'A research prototype with public firmware and application code. Its scope is sensor integration and machine-learning-assisted exploration; clinical performance has not been established.',
    status: 'Research prototype',
  },
  {
    slug: 'pure-harvest', title: 'Pure Harvest', category: 'Web development',
    label: 'Full-stack · Agriculture', year: '2024',
    image: 'media/pure-harvest.webp', imageAlt: 'Pure Harvest agricultural marketplace homepage',
    description: 'An agricultural marketplace that connects farmers and buyers through product listings, bookings, and order management.',
    stack: ['Django', 'Python', 'HTML', 'CSS', 'JavaScript', 'MySQL'],
    problem: 'Farmers and buyers need an organized way to find products, manage bookings, and keep track of orders.',
    objective: 'Create a marketplace with dedicated farmer and buyer roles and a connected workflow from product discovery to order management.',
    architecture: ['Farmer and buyer interfaces', 'Django application', 'Marketplace and order workflows', 'MySQL records'],
    features: ['Farmer and buyer roles', 'Agricultural product listings', 'Booking and order management', 'Role-based workflows'],
    contributions: ['Tested role permissions for farmers and buyers.', 'Checked relational data integrity.', 'Validated marketplace and order workflows.'],
    challenges: 'The application needs consistent access rules and related product, booking, and order records. Testing focused on permissions and data integrity across user workflows.',
    outcome: 'An academic marketplace project documented in my resume, with an original interface screenshot shown below.',
    status: 'Academic project',
  },
  {
    slug: 'department-fest', title: 'Department Fest Management', category: 'Web development',
    label: 'Web application · Event operations', year: '2023',
    image: 'media/department-fest.webp', imageAlt: 'Department festival event registration website',
    description: 'A web application for organizing college events, managing participants, and generating certificates.',
    stack: ['PHP', 'HTML', 'CSS', 'JavaScript'],
    problem: 'College festivals involve event registrations, participant records, and certificates that need to remain consistent throughout the event.',
    objective: 'Provide an organized web-based workflow for event registration, participant management, and certificate generation.',
    architecture: ['Event browsing', 'Participant registration', 'PHP event-management workflows', 'Certificate generation'],
    features: ['Event registration', 'Participant management', 'Certificate generation', 'Web-based event information'],
    contributions: ['Checked event registration and participant workflows.', 'Tested certificate generation against participant records.'],
    challenges: 'Registration details and participant records need to carry through correctly to certificates. Validation focused on these connected workflows.',
    outcome: 'An academic event-management application documented in my resume and illustrated by the original project screenshot.',
    status: 'Academic project',
  },
];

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
  { degree: 'Master of Computer Applications', institution: 'FISAT, Angamaly', period: '2024 — 2026', result: 'CGPA 8.12', label: 'MCA' },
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
