export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A modern e-commerce platform with responsive design, advanced filtering, and seamless checkout experience.',
    image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com'
  },
  {
    id: 2,
    title: 'Portfolio Website',
    description: 'Clean and minimalist portfolio website for a creative agency with smooth animations and interactive elements.',
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
    technologies: ['Next.js', 'Framer Motion', 'SCSS', 'Contentful'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com'
  },
  {
    id: 3,
    title: 'Dashboard Analytics',
    description: 'Comprehensive analytics dashboard with real-time data visualization and customizable widgets.',
    image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800',
    technologies: ['Vue.js', 'D3.js', 'Python', 'PostgreSQL'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com'
  },
  {
    id: 4,
    title: 'Mobile App Design',
    description: 'User-centered mobile application design focusing on intuitive navigation and engaging user experience.',
    image: 'https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=800',
    technologies: ['Figma', 'Prototype', 'User Research', 'React Native'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com'
  },
  {
    id: 5,
    title: 'SaaS Landing Page',
    description: 'High-converting landing page for a SaaS product with compelling copy and strategic call-to-actions.',
    image: 'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=800',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Optimization'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com'
  },
  {
    id: 6,
    title: 'Blog Platform',
    description: 'Modern blog platform with content management system, search functionality, and social sharing features.',
    image: 'https://images.pexels.com/photos/261662/pexels-photo-261662.jpeg?auto=compress&cs=tinysrgb&w=800',
    technologies: ['WordPress', 'PHP', 'MySQL', 'Custom Themes'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com'
  }
];