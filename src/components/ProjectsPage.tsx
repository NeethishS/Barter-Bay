import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import GlassCard from './GlassCard';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProjectsPageProps {
  onNavigate: (page: string) => void;
}

export default function ProjectsPage({ onNavigate }: ProjectsPageProps) {
  const projects = [
    {
      title: 'Digital Portfolio Website',
      description: 'A modern portfolio website showcasing my skills and projects with glassmorphism design and smooth animations. Built with React and Tailwind CSS for a responsive and elegant user experience.',
      image: 'https://images.unsplash.com/photo-1642143231828-786fbd515a13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwcG9ydGZvbGlvJTIwd2Vic2l0ZXxlbnwxfHx8fDE3NTg1NDA5MTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      technologies: ['React', 'Tailwind CSS', 'JavaScript', 'HTML', 'CSS'],
      features: ['Responsive design', 'Glassmorphism effects', 'Smooth animations', 'Modern UI/UX'],
      liveUrl: '#',
      githubUrl: 'https://github.com/NeethishS',
      category: 'Web Development'
    },
    {
      title: 'Tourist Guide Application',
      description: 'A comprehensive mobile application to help tourists discover local attractions, restaurants, and cultural sites. Features interactive maps, reviews, and personalized recommendations for travelers.',
      image: 'https://images.unsplash.com/photo-1749410348464-852a98a001b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b3VyaXN0JTIwZ3VpZGUlMjBtb2JpbGUlMjBhcHB8ZW58MXx8fHwxNzU4NjM4ODE4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      technologies: ['Python', 'HTML', 'CSS', 'JavaScript'],
      features: ['Location-based services', 'Interactive maps', 'User reviews', 'Offline capability'],
      liveUrl: '#',
      githubUrl: 'https://github.com/NeethishS',
      category: 'Mobile App'
    },
    {
      title: 'Barter Bay',
      description: 'An innovative platform for item exchange and bartering, connecting users who want to trade goods without monetary transactions. Features secure user profiles, item listings, and match-making algorithms.',
      image: 'https://images.unsplash.com/photo-1752834368707-9de87b0c5976?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJ0ZXIlMjBleGNoYW5nZSUyMG1hcmtldHBsYWNlfGVufDF8fHx8MTc1ODYzODgyMnww&ixlib=rb-4.1.0&q=80&w=1080',
      technologies: ['JavaScript', 'HTML', 'CSS', 'Node.js'],
      features: ['User authentication', 'Item matching', 'Messaging system', 'Rating system'],
      liveUrl: '#',
      githubUrl: 'https://github.com/NeethishS',
      category: 'Web Platform'
    }
  ];

  return (
    <div className="min-h-screen px-6 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <button
            onClick={() => onNavigate('landing')}
            className="flex items-center space-x-2 text-white/70 hover:text-white transition-colors duration-300"
          >
            <ArrowLeft size={20} />
            <span>Back to Home</span>
          </button>
          
          <div className="flex space-x-4">
            <button
              onClick={() => onNavigate('about')}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-white transition-all duration-300"
            >
              About
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-white transition-all duration-300"
            >
              Contact
            </button>
          </div>
        </div>

        {/* Page Title */}
        <div className="text-center mb-16">
          <div className="mb-8">
            <div className="w-40 h-24 mx-auto mb-6 rounded-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1640109341881-1cd3eaf50909?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBzZXR1cHxlbnwxfHx8fDE3NTg2NDQwNjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Modern workspace"
                className="w-full h-full object-cover opacity-80"
              />
            </div>
          </div>
          <h1 className="text-white text-4xl md:text-5xl mb-4">Featured Projects</h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            A showcase of my recent work and creative endeavors in web development and software engineering
          </p>
        </div>

        {/* Projects Grid */}
        <div className="space-y-12">
          {projects.map((project, index) => (
            <GlassCard key={index} className="group">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                {/* Project Image */}
                <div className="relative overflow-hidden rounded-lg order-2 lg:order-1">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 lg:h-80 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/20 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="bg-emerald-500/20 backdrop-blur-lg border border-emerald-400/30 rounded-full px-3 py-1 text-emerald-300 text-sm">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Project Details */}
                <div className="space-y-6 order-1 lg:order-2">
                  <div>
                    <h3 className="text-white text-2xl mb-3">{project.title}</h3>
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
                          className="bg-white/10 border border-white/20 rounded-full px-3 py-1 text-white/80 text-sm hover:bg-emerald-500/20 hover:border-emerald-400/30 transition-all duration-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Features */}
                  <div>
                    <h4 className="text-white/90 mb-3">Key Features</h4>
                    <ul className="space-y-2">
                      {project.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center space-x-2 text-white/70">
                          <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>


                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="text-center mt-16">
          <GlassCard className="inline-block">
            <div className="text-center space-y-4 p-6">
              <h3 className="text-white text-xl">Explore More Projects</h3>
              <p className="text-white/70">
                Check out my GitHub for more projects and contributions
              </p>
              <a
                href="https://github.com/NeethishS"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/30 rounded-lg px-6 py-3 text-emerald-300 hover:text-emerald-200 transition-all duration-300"
              >
                <Github size={20} />
                <span>Visit GitHub</span>
              </a>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}