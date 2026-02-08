export const coursesData = [
    {
        id: 1,
        slug: 'web-development-bootcamp',
        title: 'Full Stack Web Development Bootcamp',
        category: 'Web Development',
        description: 'Master modern web development with HTML, CSS, JavaScript, React, Node.js, and databases. Build real-world projects and launch your career.',
        duration: '6 Months',
        students: 1250,
        level: 'Beginner to Advanced',
        price: '$499',
        overview: 'This comprehensive bootcamp covers everything you need to become a professional full-stack web developer. From frontend technologies to backend systems and databases, you\'ll learn by building real projects.',
        skills: [
            'HTML5 & CSS3',
            'JavaScript ES6+',
            'React.js',
            'Node.js & Express',
            'MongoDB & SQL',
            'RESTful APIs',
            'Git & GitHub',
            'Responsive Design',
            'Authentication & Security',
            'Deployment & DevOps'
        ],
        careerOpportunities: [
            'Full Stack Developer',
            'Frontend Developer',
            'Backend Developer',
            'Web Application Developer',
            'Software Engineer'
        ],
        certification: 'Industry-recognized certificate upon completion with portfolio of 5+ projects'
    },
    {
        id: 2,
        slug: 'data-science-machine-learning',
        title: 'Data Science & Machine Learning',
        category: 'Data Science',
        description: 'Learn Python, data analysis, machine learning algorithms, and AI. Work with real datasets and build predictive models.',
        duration: '8 Months',
        students: 980,
        level: 'Intermediate',
        price: '$599',
        overview: 'Dive deep into the world of data science and machine learning. Learn to extract insights from data, build predictive models, and deploy AI solutions.',
        skills: [
            'Python Programming',
            'NumPy & Pandas',
            'Data Visualization',
            'Statistical Analysis',
            'Machine Learning Algorithms',
            'Deep Learning',
            'TensorFlow & PyTorch',
            'Natural Language Processing',
            'Computer Vision',
            'Model Deployment'
        ],
        careerOpportunities: [
            'Data Scientist',
            'Machine Learning Engineer',
            'AI Specialist',
            'Data Analyst',
            'Research Scientist'
        ],
        certification: 'Professional certification with capstone project and research paper'
    },
    {
        id: 3,
        slug: 'digital-marketing-mastery',
        title: 'Digital Marketing Mastery',
        category: 'Marketing',
        description: 'Comprehensive digital marketing course covering SEO, social media, content marketing, PPC, and analytics.',
        duration: '4 Months',
        students: 1520,
        level: 'Beginner',
        price: '$399',
        overview: 'Master the art of digital marketing with hands-on training in all major channels. Learn to create effective campaigns and measure ROI.',
        skills: [
            'SEO & SEM',
            'Social Media Marketing',
            'Content Marketing',
            'Email Marketing',
            'Google Ads & Facebook Ads',
            'Google Analytics',
            'Conversion Optimization',
            'Marketing Automation',
            'Influencer Marketing',
            'Brand Strategy'
        ],
        careerOpportunities: [
            'Digital Marketing Manager',
            'SEO Specialist',
            'Social Media Manager',
            'Content Strategist',
            'Marketing Analyst'
        ],
        certification: 'Google & Facebook certified digital marketing professional'
    },
    {
        id: 4,
        slug: 'ui-ux-design-professional',
        title: 'UI/UX Design Professional',
        category: 'Design',
        description: 'Learn user interface and user experience design. Master Figma, Adobe XD, and design thinking principles.',
        duration: '5 Months',
        students: 850,
        level: 'Beginner to Intermediate',
        price: '$449',
        overview: 'Become a skilled UI/UX designer by learning design principles, user research, prototyping, and industry-standard tools.',
        skills: [
            'Design Thinking',
            'User Research',
            'Wireframing',
            'Prototyping',
            'Figma & Adobe XD',
            'Visual Design',
            'Interaction Design',
            'Usability Testing',
            'Design Systems',
            'Responsive Design'
        ],
        careerOpportunities: [
            'UI/UX Designer',
            'Product Designer',
            'Interaction Designer',
            'Visual Designer',
            'UX Researcher'
        ],
        certification: 'Professional portfolio with 10+ design projects and case studies'
    },
    {
        id: 5,
        slug: 'mobile-app-development',
        title: 'Mobile App Development',
        category: 'Mobile Development',
        description: 'Build native and cross-platform mobile apps using React Native and Flutter. Deploy to App Store and Play Store.',
        duration: '6 Months',
        students: 720,
        level: 'Intermediate',
        price: '$549',
        overview: 'Learn to build professional mobile applications for iOS and Android. Master React Native and Flutter frameworks.',
        skills: [
            'React Native',
            'Flutter & Dart',
            'Mobile UI/UX',
            'State Management',
            'API Integration',
            'Push Notifications',
            'App Store Deployment',
            'Mobile Security',
            'Performance Optimization',
            'Testing & Debugging'
        ],
        careerOpportunities: [
            'Mobile App Developer',
            'React Native Developer',
            'Flutter Developer',
            'iOS Developer',
            'Android Developer'
        ],
        certification: 'Certificate with published apps on both App Store and Play Store'
    },
    {
        id: 6,
        slug: 'cloud-computing-aws',
        title: 'Cloud Computing with AWS',
        category: 'Cloud & DevOps',
        description: 'Master Amazon Web Services (AWS) cloud platform. Learn cloud architecture, deployment, and management.',
        duration: '5 Months',
        students: 640,
        level: 'Intermediate to Advanced',
        price: '$529',
        overview: 'Become an AWS certified professional. Learn to design, deploy, and manage scalable cloud infrastructure.',
        skills: [
            'AWS Core Services',
            'EC2 & S3',
            'Lambda & Serverless',
            'Docker & Kubernetes',
            'CI/CD Pipelines',
            'Cloud Security',
            'Monitoring & Logging',
            'Infrastructure as Code',
            'Cost Optimization',
            'High Availability'
        ],
        careerOpportunities: [
            'Cloud Engineer',
            'DevOps Engineer',
            'Solutions Architect',
            'Site Reliability Engineer',
            'Cloud Security Specialist'
        ],
        certification: 'AWS Solutions Architect Associate certification preparation included'
    }
];

export const getCourseBySlug = (slug) => {
    return coursesData.find(course => course.slug === slug);
};

export const getCoursesByCategory = (category) => {
    if (!category) return coursesData;
    return coursesData.filter(course => course.category === category);
};

export const categories = [
    'All',
    'Web Development',
    'Data Science',
    'Marketing',
    'Design',
    'Mobile Development',
    'Cloud & DevOps'
];
