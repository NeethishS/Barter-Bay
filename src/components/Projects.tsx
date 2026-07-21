import { ExternalLink, Github } from 'lucide-react';
import GlassCard from './GlassCard';
import { ImageWithFallback } from './figma/ImageWithFallback';

export default function Projects() {
  const projects = [
    {
      title: 'Digital Portfolio Website',
      description: 'A modern portfolio website showcasing my skills and projects with glassmorphism design and smooth animations.',
      image: 'https://images.unsplash.com/photo-1642143231828-786fbd515a13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwcG9ydGZvbGlvJTIwd2Vic2l0ZXxlbnwxfHx8fDE3NTg1NDA5MTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      technologies: ['React', 'Tailwind CSS', 'JavaScript'],
      liveUrl: '#',
      githubUrl: 'https://github.com/NeethishS'
    },
    {
      title: 'Tourist Guide Application',
      description: 'A comprehensive mobile application to help tourists discover local attractions, restaurants, and cultural sites.',
      image: 'https://images.unsplash.com/photo-1749410348464-852a98a001b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b3VyaXN0JTIwZ3VpZGUlMjBtb2JpbGUlMjBhcHB8ZW58MXx8fHwxNzU4NjM4ODE4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      technologies: ['Python', 'HTML', 'CSS'],
      liveUrl: '#',
      githubUrl: 'https://github.com/NeethishS'
    },
    {
      title: 'Barter Bay',
      description: 'An innovative platform for item exchange and bartering, connecting users who want to trade goods without monetary transactions.',
      image: 'https://images.unsplash.com/photo-1752834368707-9de87b0c5976?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJ0ZXIlMjBleGNoYW5nZSUyMG1hcmtldHBsYWNlfGVufDF8fHx8MTc1ODYzODgyMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      technologies: ['JavaScript', 'HTML', 'CSS'],
      liveUrl: '#',
      githubUrl: 'https://github.com/NeethishS'
    }
  ];

  return (
    <section id="projects" className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-6xl mx-auto w-full">
        <div className="text-center mb-16">
          <h2 className="text-white text-3xl md:text-4xl mb-4">Featured Projects</h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            A showcase of my recent work and creative endeavors
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <GlassCard key={index} className="group hover:scale-105 transition-transform duration-300">
              <div className="space-y-4">
                <div className="relative overflow-hidden rounded-lg">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>

                <div className="space-y-3">
                  <h3 className="text-white text-lg">{project.title}</h3>
                  <p className="text-white/70 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="bg-white/10 border border-white/20 rounded-full px-3 py-1 text-white/80 text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center space-x-4 pt-2">
                    <a
                      href={project.liveUrl}
                      className="flex items-center space-x-2 text-white/70 hover:text-white transition-colors duration-300"
                    >
                      <ExternalLink size={16} />
                      <span className="text-sm">Live Demo</span>
                    </a>
                    <a
                      href={project.githubUrl}
                      className="flex items-center space-x-2 text-white/70 hover:text-white transition-colors duration-300"
                    >
                      <Github size={16} />
                      <span className="text-sm">Code</span>
                    </a>
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}