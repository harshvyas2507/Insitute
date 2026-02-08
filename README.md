# EduInstitute - Modern Educational Institute Website

A professional, modern educational institute website built with React and Tailwind CSS. Features a clean, minimalist design with smooth animations and a premium user experience.

## 🚀 Features

### Pages Implemented
- **Home** - Hero section, features, stats, courses, testimonials, and CTA
- **About Us** - Mission, vision, values, journey timeline, and leadership team
- **Courses** - Course grid with category filtering
- **Course Detail** - Individual course pages with detailed information
- **Why Choose Us** - Value propositions and competitive advantages
- **Testimonials** - Student success stories and reviews
- **Blog** - Article listing with category filtering
- **Blog Detail** - Individual article pages
- **Contact** - Contact form with information cards
- **Certificate Verification** - Verify certificate authenticity

### Key Features
✅ Fully responsive design (mobile-first)
✅ Modern, clean UI with Tailwind CSS
✅ Smooth animations and transitions
✅ React Router for navigation
✅ Reusable component architecture
✅ Professional color scheme with gradients
✅ Accessible and SEO-friendly
✅ Custom scrollbar styling
✅ Grid pattern backgrounds
✅ Interactive hover effects

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.jsx
│   ├── Card.jsx
│   ├── CourseCard.jsx
│   ├── Footer.jsx
│   ├── Navbar.jsx
│   ├── SectionWrapper.jsx
│   └── TestimonialCard.jsx
├── pages/              # Page components
│   ├── About.jsx
│   ├── Blog.jsx
│   ├── BlogDetail.jsx
│   ├── Contact.jsx
│   ├── CourseDetail.jsx
│   ├── Courses.jsx
│   ├── Home.jsx
│   ├── Testimonials.jsx
│   ├── VerifyCertificate.jsx
│   └── WhyChooseUs.jsx
├── data/               # Mock data
│   ├── blogData.js
│   ├── coursesData.js
│   └── testimonialsData.js
├── App.jsx             # Main app with routing
├── index.css           # Global styles
└── main.jsx            # Entry point
```

## 🎨 Design Philosophy

### Color Palette
- **Primary**: Blue (#3B82F6) to Indigo (#6366F1) gradients
- **Backgrounds**: White, Gray-50, and subtle gradients
- **Text**: Gray-900 for headings, Gray-600/700 for body text
- **Accents**: Green for success, Red for errors

### Typography
- **Headings**: Bold, large sizes (3xl to 5xl)
- **Body**: Regular weight, comfortable line height
- **Emphasis**: Gradient text for key phrases

### Components
All components follow a consistent design system:
- Rounded corners (rounded-lg, rounded-xl)
- Soft shadows (shadow-md, shadow-lg)
- Smooth transitions (duration-200, duration-300)
- Hover effects on interactive elements

## 🛠️ Tech Stack

- **React** 19.2.0 - UI library
- **React Router DOM** 7.x - Client-side routing
- **Tailwind CSS** 4.1.18 - Utility-first CSS framework
- **Vite** 7.2.4 - Build tool and dev server

## 📦 Installation & Setup

The project is already set up and running. To view it:

1. Ensure the dev server is running:
   ```bash
   npm run dev
   ```

2. Open your browser and navigate to:
   ```
   http://localhost:5173
   ```

## 🧭 Navigation

### Main Routes
- `/` - Home page
- `/about` - About Us
- `/courses` - All courses
- `/courses/:slug` - Individual course details
- `/why-choose-us` - Why Choose Us
- `/testimonials` - Student testimonials
- `/blog` - Blog listing
- `/blog/:slug` - Individual blog post
- `/contact` - Contact form
- `/verify-certificate` - Certificate verification

## 📊 Sample Data

### Courses (6 total)
1. Full Stack Web Development Bootcamp
2. Data Science & Machine Learning
3. Digital Marketing Mastery
4. UI/UX Design Professional
5. Mobile App Development
6. Cloud Computing with AWS

### Blog Posts (6 total)
Articles covering technology, career advice, marketing, and design topics

### Testimonials (9 total)
Student reviews with 5-star ratings

### Certificate Verification
Try these sample certificate IDs:
- `CERT-2026-001` - Sarah Johnson
- `CERT-2026-002` - Michael Chen

## 🎯 Key Components

### Reusable Components

**Button**
- Variants: primary, secondary, outline
- Sizes: sm, md, lg
- Smooth hover effects

**Card**
- Optional hover animation
- Consistent shadow and border radius
- Flexible content

**SectionWrapper**
- Consistent padding and spacing
- Background variants: white, gray, gradient
- Container max-width management

**CourseCard**
- Course image placeholder
- Category badge
- Duration and student count
- CTA button

**TestimonialCard**
- Quote icon
- 5-star rating display
- Student avatar with initials
- Course name

## 🎨 Styling Guidelines

### Spacing
- Section padding: `py-16 md:py-24`
- Card padding: `p-6` or `p-8`
- Grid gaps: `gap-6 md:gap-8`

### Responsive Breakpoints
- Mobile: default
- Tablet: `md:` (768px)
- Desktop: `lg:` (1024px)

### Animations
- Transitions: `transition-all duration-200` or `duration-300`
- Hover transforms: `hover:-translate-y-1`
- Hover shadows: `hover:shadow-xl`

## 🔧 Customization

### Adding New Courses
Edit `src/data/coursesData.js` and add a new course object with:
- id, slug, title, category, description
- duration, students, level, price
- overview, skills, careerOpportunities, certification

### Adding Blog Posts
Edit `src/data/blogData.js` and add a new blog object with:
- id, slug, title, category, author
- date, readTime, excerpt, content (HTML)

### Adding Testimonials
Edit `src/data/testimonialsData.js` and add a new testimonial with:
- id, name, course, feedback, rating

## 📱 Mobile Responsiveness

The entire website is fully responsive with:
- Mobile-first design approach
- Hamburger menu for mobile navigation
- Responsive grid layouts (1 col → 2 cols → 3/4 cols)
- Touch-friendly button sizes
- Optimized typography for small screens

## ♿ Accessibility

- Semantic HTML elements
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus visible states
- Sufficient color contrast
- Alt text ready (images would need alt attributes)

## 🚀 Performance

- Minimal dependencies
- Optimized component structure
- Lazy loading ready (can be added)
- Fast Vite build system
- Efficient Tailwind CSS purging

## 📝 Future Enhancements

Potential additions:
- [ ] Dark mode toggle
- [ ] Search functionality
- [ ] Course enrollment system
- [ ] User authentication
- [ ] Payment integration
- [ ] Video testimonials
- [ ] Live chat support
- [ ] Newsletter integration
- [ ] Multi-language support
- [ ] Analytics integration

## 🤝 Contributing

This is a demonstration project. For production use:
1. Replace mock data with real API calls
2. Add form validation and submission logic
3. Implement proper error handling
4. Add loading states
5. Optimize images
6. Add meta tags for SEO
7. Implement analytics

## 📄 License

This project is created for demonstration purposes.

## 👨‍💻 Development

Built with modern web development best practices:
- Component-based architecture
- Separation of concerns
- Reusable utilities
- Consistent naming conventions
- Clean code principles

---

**Note**: This is a UI-only implementation. Backend integration, form submissions, and data persistence would need to be implemented for production use.
