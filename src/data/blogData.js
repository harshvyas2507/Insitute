export const blogData = [
    {
        id: 1,
        slug: 'top-programming-languages-2026',
        title: 'Top 10 Programming Languages to Learn in 2026',
        category: 'Technology',
        author: 'John Smith',
        date: '2026-01-15',
        readTime: '8 min read',
        excerpt: 'Discover the most in-demand programming languages that will shape the future of software development and boost your career prospects.',
        content: `
      <h2>Introduction</h2>
      <p>The technology landscape is constantly evolving, and staying ahead means learning the right programming languages. In 2026, certain languages stand out for their versatility, demand, and future potential.</p>
      
      <h2>1. Python</h2>
      <p>Python continues to dominate in data science, machine learning, and web development. Its simplicity and extensive libraries make it the go-to choice for beginners and experts alike.</p>
      
      <h2>2. JavaScript/TypeScript</h2>
      <p>Essential for web development, JavaScript and its typed superset TypeScript power modern web applications and are crucial for full-stack developers.</p>
      
      <h2>3. Rust</h2>
      <p>Known for memory safety and performance, Rust is gaining traction in systems programming and is loved by developers for its reliability.</p>
      
      <h2>Conclusion</h2>
      <p>Choosing the right programming language depends on your career goals. Focus on languages that align with your interests and industry demand.</p>
    `
    },
    {
        id: 2,
        slug: 'machine-learning-career-guide',
        title: 'Complete Guide to Starting a Career in Machine Learning',
        category: 'Career',
        author: 'Dr. Sarah Williams',
        date: '2026-01-20',
        readTime: '12 min read',
        excerpt: 'A comprehensive roadmap for aspiring machine learning engineers, from foundational skills to landing your first job.',
        content: `
      <h2>Why Machine Learning?</h2>
      <p>Machine learning is revolutionizing industries from healthcare to finance. The demand for ML engineers has never been higher, with salaries reflecting this trend.</p>
      
      <h2>Essential Skills</h2>
      <p>To succeed in ML, you need a strong foundation in mathematics, programming (Python), and understanding of algorithms. Start with linear algebra, calculus, and statistics.</p>
      
      <h2>Learning Path</h2>
      <p>Begin with online courses, work on personal projects, contribute to open-source, and build a portfolio showcasing your work.</p>
      
      <h2>Job Search Tips</h2>
      <p>Network with professionals, attend conferences, and prepare for technical interviews by practicing coding challenges and ML concepts.</p>
    `
    },
    {
        id: 3,
        slug: 'digital-marketing-trends-2026',
        title: '7 Digital Marketing Trends Dominating 2026',
        category: 'Marketing',
        author: 'Emily Chen',
        date: '2026-02-01',
        readTime: '6 min read',
        excerpt: 'Stay ahead of the curve with these emerging digital marketing trends that are reshaping how businesses connect with customers.',
        content: `
      <h2>The Evolution of Digital Marketing</h2>
      <p>Digital marketing continues to evolve at a rapid pace. Here are the trends you need to know to stay competitive.</p>
      
      <h2>1. AI-Powered Personalization</h2>
      <p>Artificial intelligence is enabling hyper-personalized customer experiences at scale, from content recommendations to chatbots.</p>
      
      <h2>2. Voice Search Optimization</h2>
      <p>With the rise of smart speakers, optimizing for voice search is no longer optional but essential for visibility.</p>
      
      <h2>3. Video Content Dominance</h2>
      <p>Short-form video content continues to drive engagement across all platforms, making video marketing skills crucial.</p>
    `
    },
    {
        id: 4,
        slug: 'ui-ux-design-principles',
        title: 'Essential UI/UX Design Principles Every Designer Should Know',
        category: 'Design',
        author: 'Michael Brown',
        date: '2026-02-05',
        readTime: '10 min read',
        excerpt: 'Master the fundamental principles of user interface and user experience design to create products users love.',
        content: `
      <h2>The Foundation of Great Design</h2>
      <p>Great design is invisible. It guides users effortlessly through their journey while delighting them at every touchpoint.</p>
      
      <h2>User-Centered Design</h2>
      <p>Always start with user research. Understand your users' needs, pain points, and behaviors before designing solutions.</p>
      
      <h2>Consistency is Key</h2>
      <p>Maintain consistency in visual elements, interactions, and terminology throughout your product to reduce cognitive load.</p>
      
      <h2>Accessibility Matters</h2>
      <p>Design for everyone. Follow WCAG guidelines to ensure your designs are accessible to users with disabilities.</p>
    `
    },
    {
        id: 5,
        slug: 'cloud-computing-benefits',
        title: 'Why Every Business Needs Cloud Computing in 2026',
        category: 'Technology',
        author: 'David Kumar',
        date: '2026-02-10',
        readTime: '7 min read',
        excerpt: 'Explore how cloud computing is transforming businesses and why it\'s essential for modern operations.',
        content: `
      <h2>The Cloud Revolution</h2>
      <p>Cloud computing has moved from a nice-to-have to a must-have for businesses of all sizes.</p>
      
      <h2>Cost Efficiency</h2>
      <p>Eliminate expensive hardware investments and pay only for what you use with cloud services.</p>
      
      <h2>Scalability</h2>
      <p>Scale resources up or down instantly based on demand, ensuring optimal performance and cost.</p>
      
      <h2>Security and Reliability</h2>
      <p>Leading cloud providers offer enterprise-grade security and 99.99% uptime guarantees.</p>
    `
    },
    {
        id: 6,
        slug: 'web-development-best-practices',
        title: 'Modern Web Development Best Practices for 2026',
        category: 'Technology',
        author: 'Lisa Anderson',
        date: '2026-02-12',
        readTime: '9 min read',
        excerpt: 'Learn the latest best practices in web development to build fast, secure, and maintainable applications.',
        content: `
      <h2>Building Better Websites</h2>
      <p>Modern web development requires following best practices to create exceptional user experiences.</p>
      
      <h2>Performance Optimization</h2>
      <p>Optimize images, minimize JavaScript, and leverage caching to ensure lightning-fast load times.</p>
      
      <h2>Mobile-First Approach</h2>
      <p>Design for mobile devices first, then progressively enhance for larger screens.</p>
      
      <h2>Security First</h2>
      <p>Implement HTTPS, sanitize inputs, and follow OWASP guidelines to protect your users.</p>
    `
    }
];

export const getBlogBySlug = (slug) => {
    return blogData.find(blog => blog.slug === slug);
};

export const getBlogsByCategory = (category) => {
    if (!category || category === 'All') return blogData;
    return blogData.filter(blog => blog.category === category);
};

export const blogCategories = ['All', 'Technology', 'Career', 'Marketing', 'Design'];
