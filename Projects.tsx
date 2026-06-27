import { ExternalLink, Github, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState, useMemo } from 'react';
import MovieRecommenderCaseStudy from './MovieRecommenderCaseStudy';

interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl?: string;
  repoUrl: string;
  featured?: boolean;
}

const projects: Project[] = [
  {
    id: '1',
    title: 'Content-Based Movie Recommendation System',
    description: 'Intelligent movie recommendation engine that analyzes movie metadata and user preferences using TF-IDF vectorization and cosine similarity algorithms. Built with Python and scikit-learn for ML computations, Streamlit for interactive UI, and integrated with TMDB API for comprehensive movie database. Features include personalized recommendations, movie similarity analysis, and real-time data fetching. Deployed on Streamlit Cloud with optimized performance.',
    image: '/manus-storage/project-showcase-1_a23e8beb.png',
    tags: ['Python', 'Machine Learning', 'scikit-learn', 'Streamlit', 'TMDB API', 'TF-IDF', 'Data Science'],
    liveUrl: 'https://movie-recommender.streamlit.app',
    repoUrl: 'https://github.com/shazam16/movie-recommendation-system',
    featured: true,
  },
  {
    id: '2',
    title: 'E-Commerce Platform (MERN Stack)',
    description: 'Production-ready full-stack e-commerce application built with MERN stack (MongoDB, Express, React, Node.js). Features comprehensive product catalog with advanced filtering, secure shopping cart, user authentication with JWT, Stripe payment integration, and order management. Includes admin dashboard for inventory tracking, product management, and sales analytics. Implements responsive design, real-time inventory updates, and optimized database queries for scalability.',
    image: '/manus-storage/project-showcase-2_bbe801e6.png',
    tags: ['React', 'Node.js', 'MongoDB', 'Express', 'Stripe', 'JWT', 'Redux'],
    liveUrl: 'https://ecommerce-mern.vercel.app',
    repoUrl: 'https://github.com/shazam16/ecommerce-mern',
    featured: true,
  },
  {
    id: '3',
    title: 'MERN E-Learning Dashboard',
    description: 'Comprehensive e-learning platform dashboard built with MERN stack for managing courses, students, and learning progress. Features real-time student enrollment tracking, course content management, progress analytics with interactive charts, and user role-based access control. Implements video streaming integration, assignment submission system, and automated grading. Built with React for responsive UI, Node.js/Express for scalable backend, MongoDB for flexible data storage, and Chart.js for analytics visualization.',
    image: '/manus-storage/project-showcase-1_a23e8beb.png',
    tags: ['React', 'Node.js', 'MongoDB', 'Express', 'Chart.js', 'REST API'],
    liveUrl: 'https://elearning-dashboard.vercel.app',
    repoUrl: 'https://github.com/shazam16/elearning-dashboard',
    featured: true,
  },
  {
    id: '4',
    title: 'RESTful API Backend with Authentication',
    description: 'Robust and scalable REST API backend built with Node.js and Express.js, featuring JWT-based authentication, role-based access control (RBAC), comprehensive error handling, and request validation. Includes complete API documentation with Swagger/OpenAPI specification, rate limiting, CORS configuration, and security best practices. Deployed on cloud infrastructure with MongoDB Atlas for data persistence and Redis for caching.',
    image: '/manus-storage/project-showcase-2_bbe801e6.png',
    tags: ['Node.js', 'Express', 'MongoDB', 'JWT', 'REST API', 'Swagger'],
    repoUrl: 'https://github.com/shazam16/rest-api-backend',
  },
  {
    id: '5',
    title: 'Predictive Analytics ML Pipeline',
    description: 'Complete end-to-end machine learning pipeline for predictive analytics and data-driven insights. Includes comprehensive data preprocessing, exploratory data analysis, feature engineering, model training with scikit-learn, hyperparameter tuning, and model evaluation. Deployed as Flask REST API with PostgreSQL backend for data persistence. Features model versioning, performance monitoring, and automated retraining capabilities.',
    image: '/manus-storage/project-showcase-1_a23e8beb.png',
    tags: ['Python', 'Machine Learning', 'scikit-learn', 'Flask', 'PostgreSQL', 'Data Science'],
    repoUrl: 'https://github.com/shazam16/ml-deployment',
  },
  {
    id: '6',
    title: 'Real-time Chat Application',
    description: 'Full-featured real-time chat application built with WebSocket technology using Socket.io for instant messaging. Features include user authentication with JWT, message persistence in MongoDB, typing indicators, user presence detection, message history retrieval, and room-based chat functionality. Built with React for responsive UI, Node.js/Express for backend, and Socket.io for real-time bidirectional communication. Includes user profiles, message search, and notification system.',
    image: '/manus-storage/project-showcase-2_bbe801e6.png',
    tags: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'WebSocket', 'JWT', 'Real-time'],
    liveUrl: 'https://chat-app-realtime.vercel.app',
    repoUrl: 'https://github.com/shazam16/realtime-chat',
  },
];

// Extract all unique technologies from projects
const getAllTechnologies = (projectList: Project[]): string[] => {
  const techSet = new Set<string>();
  projectList.forEach((project) => {
    project.tags.forEach((tag) => techSet.add(tag));
  });
  return Array.from(techSet).sort();
};

export default function Projects() {
  const [selectedTechs, setSelectedTechs] = useState<string[]>([]);
  const [caseStudyOpen, setCaseStudyOpen] = useState(false);
  const allTechs = useMemo(() => getAllTechnologies(projects), []);

  // Filter projects based on selected technologies
  const filteredProjects = useMemo(() => {
    if (selectedTechs.length === 0) {
      return projects;
    }
    return projects.filter((project) =>
      selectedTechs.some((tech) => project.tags.includes(tech))
    );
  }, [selectedTechs]);

  const handleTechToggle = (tech: string) => {
    setSelectedTechs((prev) =>
      prev.includes(tech)
        ? prev.filter((t) => t !== tech)
        : [...prev, tech]
    );
  };

  const handleClearFilters = () => {
    setSelectedTechs([]);
  };

  const staggerClasses = ['stagger-1', 'stagger-2', 'stagger-3', 'stagger-4'];

  return (
    <section className="py-20 bg-background">
      <div className="container max-w-6xl mx-auto px-4">
        {/* Section Header */}
        <div className="mb-16 animate-in">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured Projects
          </h2>
          <div className="w-16 h-1 bg-accent rounded-full" />
          <p className="text-gray-400 mt-6 max-w-2xl">
            A selection of projects showcasing my expertise in AI/ML, full-stack development, and building practical applications that solve real-world problems.
          </p>
        </div>

        {/* Technology Filter */}
        <div className="mb-12 animate-in">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm uppercase tracking-widest text-gray-400 font-semibold">
              Filter by Technology
            </h3>
            {selectedTechs.length > 0 && (
              <button
                onClick={handleClearFilters}
                className="text-xs text-accent hover:text-accent/80 transition-colors flex items-center gap-1"
              >
                <X className="w-3 h-3" />
                Clear Filters
              </button>
            )}
          </div>

          {/* Tech Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            {allTechs.map((tech) => {
              const isSelected = selectedTechs.includes(tech);
              return (
                <button
                  key={tech}
                  onClick={() => handleTechToggle(tech)}
                  className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 border ${
                    isSelected
                      ? 'bg-accent text-accent-foreground border-accent shadow-lg shadow-accent/50'
                      : 'bg-card border-border text-gray-300 hover:border-accent/50 hover:text-gray-200'
                  }`}
                >
                  {tech}
                </button>
              );
            })}
          </div>

          {/* Results Count */}
          <div className="mt-4 text-sm text-gray-400">
            Showing {filteredProjects.length} of {projects.length} project{projects.length !== 1 ? 's' : ''}
            {selectedTechs.length > 0 && (
              <span className="text-accent ml-2">
                ({selectedTechs.length} filter{selectedTechs.length !== 1 ? 's' : ''} active)
              </span>
            )}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project, index) => (
              <article
                key={project.id}
                className={`animate-in ${staggerClasses[index % 4]} group`}
              >
                <div className={`bg-card border rounded-lg overflow-hidden hover:border-accent-glow transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 ${
                  project.featured ? 'border-accent/50' : 'border-border'
                }`}>
                  {/* Featured Badge */}
                  {project.featured && (
                    <div className="absolute top-4 right-4 z-10 px-3 py-1 bg-accent text-accent-foreground text-xs font-bold rounded-full">
                      Featured
                    </div>
                  )}

                  {/* Project Image */}
                  <div className="relative overflow-hidden h-48 bg-secondary">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300" />
                  </div>

                  {/* Project Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag) => {
                        const isTagSelected = selectedTechs.includes(tag);
                        return (
                          <button
                            key={tag}
                            onClick={() => handleTechToggle(tag)}
                            className={`px-2 py-1 text-xs rounded border transition-all duration-200 cursor-pointer ${
                              isTagSelected
                                ? 'bg-accent/20 border-accent text-accent'
                                : 'bg-secondary text-gray-300 border-border hover:border-accent/50 hover:text-gray-200'
                            }`}
                          >
                            {tag}
                          </button>
                        );
                      })}
                    </div>

                    {/* Links */}
                    <div className="flex gap-3 flex-wrap">
                      {project.featured && project.id === '1' && (
                        <button
                          onClick={() => setCaseStudyOpen(true)}
                          className="px-3 py-2 text-sm bg-accent/10 border border-accent text-accent rounded hover:bg-accent/20 transition-colors font-medium"
                        >
                          📋 Case Study
                        </button>
                      )}
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <Button
                            variant="default"
                            size="sm"
                            className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2"
                          >
                            <ExternalLink className="w-4 h-4" />
                            Live Demo
                          </Button>
                        </a>
                      )}
                      <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-accent text-accent hover:bg-accent/10 gap-2"
                        >
                          <Github className="w-4 h-4" />
                          Repository
                        </Button>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))
          ) : (
            <div className="col-span-full py-12 text-center">
              <p className="text-gray-400 text-lg mb-4">
                No projects found with the selected technologies.
              </p>
              <button
                onClick={handleClearFilters}
                className="text-accent hover:text-accent/80 transition-colors underline"
              >
                Clear filters to see all projects
              </button>
            </div>
          )
        }
      </div>

      {/* Case Study Modal */}
      <MovieRecommenderCaseStudy
        isOpen={caseStudyOpen}
        onClose={() => setCaseStudyOpen(false)}
      />
      </div>
    </section>
  );
}
