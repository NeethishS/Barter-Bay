import { ArrowLeft, Filter, X, ExternalLink, Github, Calendar, Users, Zap } from 'lucide-react';
import { useState, useEffect } from 'react';
import GlassCard from './GlassCard';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface EnhancedProjectsPageProps {
  onNavigate: (page: string) => void;
}

interface Project {
  id: number;
  title: string;
  description: string;
  fullDescription: string;
  image: string;
  technologies: string[];
  features: string[];
  category: string;
  status: string;
  timeline: string;
  teamSize: string;
  challenges: string[];
  learnings: string[];
}

export default function EnhancedProjectsPage({ onNavigate }: EnhancedProjectsPageProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);

  const categories = ['All', 'Frontend', 'AI', 'College Projects'];

  const projects: Project[] = [
    {
      id: 1,
      title: 'Digital Portfolio Website',
      description: 'A modern portfolio website showcasing my skills and projects with glassmorphism design and smooth animations.',
      fullDescription: 'This portfolio represents the culmination of my frontend development skills, featuring a modern glassmorphism design with interactive animations and responsive layouts. Built with cutting-edge technologies to showcase my work in an engaging and professional manner.',
      image: 'https://images.unsplash.com/photo-1642143231828-786fbd515a13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwcG9ydGZvbGlvJTIwd2Vic2l0ZXxlbnwxfHx8fDE3NTg1NDA5MTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
      features: ['Responsive design', 'Dark/Light mode', 'Smooth animations', 'Modern UI/UX', 'Interactive components'],
      category: 'Frontend',
      status: 'Completed',
      timeline: '2 weeks',
      teamSize: 'Solo project',
      challenges: [
        'Implementing complex glassmorphism effects',
        'Optimizing animations for performance',
        'Creating responsive layouts across all devices'
      ],
      learnings: [
        'Advanced CSS techniques and modern design patterns',
        'React best practices and component optimization',
        'User experience design principles'
      ]
    },
    {
      id: 2,
      title: 'Tourist Guide Application',
      description: 'A comprehensive mobile application to help tourists discover local attractions, restaurants, and cultural sites.',
      fullDescription: 'An intelligent tourist guide application that leverages location-based services and AI recommendations to provide personalized travel experiences. Features interactive maps, real-time reviews, and cultural insights to enhance tourism experiences.',
      image: 'https://images.unsplash.com/photo-1749410348464-852a98a001b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b3VyaXN0JTIwZ3VpZGUlMjBtb2JpbGUlMjBhcHB8ZW58MXx8fHwxNzU4NjM4ODE4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      technologies: ['Python', 'HTML', 'CSS', 'JavaScript', 'Google Maps API'],
      features: ['Location-based services', 'Interactive maps', 'User reviews', 'Offline capability', 'AI recommendations'],
      category: 'AI',
      status: 'In Progress',
      timeline: '1 month',
      teamSize: '3 members',
      challenges: [
        'Integrating multiple APIs efficiently',
        'Implementing offline functionality',
        'Creating accurate recommendation algorithms'
      ],
      learnings: [
        'API integration and data management',
        'Mobile-first development approach',
        'AI/ML implementation in web applications'
      ]
    },
    {
      id: 3,
      title: 'Barter Bay',
      description: 'An innovative platform for item exchange and bartering, connecting users who want to trade goods without monetary transactions.',
      fullDescription: 'A revolutionary peer-to-peer trading platform that eliminates the need for monetary transactions. Features intelligent matching algorithms, secure user verification, and a comprehensive rating system to facilitate safe and efficient bartering between users.',
      image: 'https://images.unsplash.com/photo-1752834368707-9de87b0c5976?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJ0ZXIlMjBleGNoYW5nZSUyMG1hcmtldHBsYWNlfGVufDF8fHx8MTc1ODYzODgyMnww&ixlib=rb-4.1.0&q=80&w=1080',
      technologies: ['JavaScript', 'HTML', 'CSS', 'Node.js', 'MongoDB'],
      features: ['User authentication', 'Item matching', 'Messaging system', 'Rating system', 'Secure transactions'],
      category: 'College Projects',
      status: 'Completed',
      timeline: '6 weeks',
      teamSize: '4 members',
      challenges: [
        'Designing a fair matching algorithm',
        'Implementing secure user authentication',
        'Creating an intuitive user interface'
      ],
      learnings: [
        'Full-stack development skills',
        'Database design and management',
        'Team collaboration and project management'
      ]
    }
  ];

  useEffect(() => {
    setIsVisible(true);
    setFilteredProjects(projects);
  }, []);

  useEffect(() => {
    if (selectedCategory === 'All') {
      setFilteredProjects(projects);
    } else {
      setFilteredProjects(projects.filter(project => project.category === selectedCategory));
    }
  }, [selectedCategory]);

  const openModal = (project: Project) => {
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <div className="min-h-screen px-6 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className={`flex items-center justify-between mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
          <button
            onClick={() => onNavigate('landing')}
            className="flex items-center space-x-2 text-white/70 hover:text-white transition-colors duration-300 group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform duration-300" />
            <span>Back to Home</span>
          </button>
          
          <div className="flex space-x-4">
            <button
              onClick={() => onNavigate('about')}
              className="px-6 py-3 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-400/30 rounded-full text-blue-200 hover:text-white transition-all duration-300 hover:scale-105"
            >
              About
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-white/80 hover:text-white transition-all duration-300 hover:scale-105"
            >
              Contact
            </button>
          </div>
        </div>

        {/* Page Title */}
        <div className={`text-center mb-16 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="mb-8">
            <div className="w-40 h-24 mx-auto mb-6 rounded-xl overflow-hidden border border-white/20 shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1640109341881-1cd3eaf50909?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBzZXR1cHxlbnwxfHx8fDE3NTg2NDQwNjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Modern workspace"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent" />
            </div>
          </div>
          <h1 className="text-white text-4xl md:text-5xl mb-4 animate-gradient bg-gradient-to-r from-white via-blue-200 to-indigo-200 bg-clip-text text-transparent">
            Featured Projects
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            A showcase of my recent work and creative endeavors in web development and software engineering
          </p>
        </div>

        {/* Filter Buttons */}
        <div className={`flex flex-wrap justify-center gap-4 mb-12 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex items-center space-x-2 text-white/70 mb-2">
            <Filter size={16} />
            <span className="text-sm">Filter by category:</span>
          </div>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full border transition-all duration-300 hover:scale-105 ${
                selectedCategory === category
                  ? 'bg-blue-500/30 border-blue-400/50 text-blue-200'
                  : 'bg-white/10 border-white/20 text-white/70 hover:bg-white/20 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="space-y-12">
          {filteredProjects.map((project, index) => (
            <GlassCard 
              key={project.id} 
              className={`group cursor-pointer hover:scale-105 transition-all duration-500 animate-fade-in-up`}
              style={{ animationDelay: `${0.6 + index * 0.2}s` }}
              onClick={() => openModal(project)}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                {/* Project Image */}
                <div className={`relative overflow-hidden rounded-xl ${index % 2 === 0 ? 'order-1' : 'order-2'}`}>
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 lg:h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="bg-blue-500/20 backdrop-blur-lg border border-blue-400/30 rounded-full px-3 py-1 text-blue-300 text-sm">
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className={`${project.status === 'Completed' ? 'bg-green-500/20 text-green-300 border-green-400/30' : 'bg-yellow-500/20 text-yellow-300 border-yellow-400/30'} backdrop-blur-lg border rounded-full px-3 py-1 text-sm`}>
                      {project.status}
                    </span>
                  </div>
                  <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-full px-4 py-2 text-white text-sm">
                      Click to view details
                    </div>
                  </div>
                </div>

                {/* Project Details */}
                <div className={`space-y-6 ${index % 2 === 0 ? 'order-2' : 'order-1'}`}>
                  <div>
                    <h3 className="text-white text-2xl mb-3 group-hover:text-blue-200 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-white/80 leading-relaxed mb-4">
                      {project.description}
                    </p>
                  </div>

                  {/* Technologies */}
                  <div>
                    <h4 className="text-white/90 mb-3">Technologies Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="bg-white/10 border border-white/20 rounded-full px-3 py-1 text-white/80 text-sm hover:bg-blue-500/20 hover:border-blue-400/30 transition-all duration-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Key Features Preview */}
                  <div>
                    <h4 className="text-white/90 mb-3">Key Features</h4>
                    <ul className="space-y-2">
                      {project.features.slice(0, 3).map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center space-x-2 text-white/70">
                          <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                          <span>{feature}</span>
                        </li>
                      ))}
                      {project.features.length > 3 && (
                        <li className="flex items-center space-x-2 text-blue-300 text-sm">
                          <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                          <span>+{project.features.length - 3} more features</span>
                        </li>
                      )}
                    </ul>
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Project Modal */}
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in-up">
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-white/20">
                <h2 className="text-white text-2xl">{selectedProject.title}</h2>
                <button
                  onClick={closeModal}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors duration-300"
                >
                  <X size={20} className="text-white" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6 space-y-8">
                {/* Project Image */}
                <div className="relative rounded-xl overflow-hidden">
                  <ImageWithFallback
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 to-transparent" />
                </div>

                {/* Project Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { icon: <Calendar size={16} />, label: 'Timeline', value: selectedProject.timeline },
                    { icon: <Users size={16} />, label: 'Team Size', value: selectedProject.teamSize },
                    { icon: <Zap size={16} />, label: 'Status', value: selectedProject.status },
                    { icon: <Filter size={16} />, label: 'Category', value: selectedProject.category }
                  ].map((stat, index) => (
                    <div key={index} className="bg-white/5 border border-white/10 rounded-lg p-4 text-center">
                      <div className="flex items-center justify-center text-blue-400 mb-2">
                        {stat.icon}
                      </div>
                      <div className="text-white text-sm mb-1">{stat.value}</div>
                      <div className="text-white/60 text-xs">{stat.label}</div>
                    </div>
                  ))}
                </div>

                {/* Full Description */}
                <div>
                  <h3 className="text-white text-xl mb-4">Project Overview</h3>
                  <p className="text-white/80 leading-relaxed">{selectedProject.fullDescription}</p>
                </div>

                {/* Technologies */}
                <div>
                  <h3 className="text-white text-xl mb-4">Technologies & Tools</h3>
                  <div className="flex flex-wrap gap-3">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="bg-blue-500/20 border border-blue-400/30 rounded-full px-4 py-2 text-blue-200 text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div>
                  <h3 className="text-white text-xl mb-4">Features & Capabilities</h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {selectedProject.features.map((feature, index) => (
                      <li key={index} className="flex items-center space-x-3 text-white/80">
                        <div className="w-2 h-2 bg-blue-400 rounded-full flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Challenges & Learnings */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-white text-xl mb-4">Challenges Overcome</h3>
                    <ul className="space-y-3">
                      {selectedProject.challenges.map((challenge, index) => (
                        <li key={index} className="flex items-start space-x-3 text-white/80">
                          <div className="w-2 h-2 bg-red-400 rounded-full flex-shrink-0 mt-2" />
                          <span className="text-sm">{challenge}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-white text-xl mb-4">Key Learnings</h3>
                    <ul className="space-y-3">
                      {selectedProject.learnings.map((learning, index) => (
                        <li key={index} className="flex items-start space-x-3 text-white/80">
                          <div className="w-2 h-2 bg-green-400 rounded-full flex-shrink-0 mt-2" />
                          <span className="text-sm">{learning}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}