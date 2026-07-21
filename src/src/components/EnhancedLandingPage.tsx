import { ArrowRight, User, Code, Mail, Download, Briefcase, GraduationCap, Trophy, Cpu } from 'lucide-react';
import { useState, useEffect } from 'react';
import GlassCard from './GlassCard';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface EnhancedLandingPageProps {
  onNavigate: (page: string) => void;
}

export default function EnhancedLandingPage({ onNavigate }: EnhancedLandingPageProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [stats, setStats] = useState({
    projects: 0,
    technologies: 0,
    internship: 0,
    year: 0
  });

  useEffect(() => {
    setIsVisible(true);
    
    // Animate counters
    const animateCounter = (target: number, key: keyof typeof stats, duration: number = 2000) => {
      const start = 0;
      const increment = target / (duration / 16);
      let current = start;
      
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        setStats(prev => ({ ...prev, [key]: Math.floor(current) }));
      }, 16);
    };

    setTimeout(() => {
      animateCounter(5, 'projects');
      animateCounter(8, 'technologies');
      animateCounter(1, 'internship');
      animateCounter(3, 'year');
    }, 500);
  }, []);

  const navigationItems = [
    {
      id: 'about',
      title: 'About Me',
      description: 'Learn about my journey and passion',
      icon: <User size={32} />,
      color: 'from-blue-500/25 to-indigo-600/25',
      hoverColor: 'hover:from-blue-400/30 hover:to-indigo-500/30',
      textColor: 'group-hover:text-blue-200'
    },
    {
      id: 'projects',
      title: 'Projects',
      description: 'Explore my featured work',
      icon: <Code size={32} />,
      color: 'from-indigo-500/25 to-violet-600/25',
      hoverColor: 'hover:from-indigo-400/30 hover:to-violet-500/30',
      textColor: 'group-hover:text-indigo-200'
    },
    {
      id: 'contact',
      title: 'Contact',
      description: 'Let\'s connect and collaborate',
      icon: <Mail size={32} />,
      color: 'from-violet-500/25 to-purple-600/25',
      hoverColor: 'hover:from-violet-400/30 hover:to-purple-500/30',
      textColor: 'group-hover:text-violet-200'
    }
  ];

  const statsData = [
    { 
      label: 'Projects', 
      value: stats.projects, 
      icon: <Code size={24} />,
      suffix: '+'
    },
    { 
      label: 'Technologies', 
      value: stats.technologies, 
      icon: <Cpu size={24} />,
      suffix: '+'
    },
    { 
      label: 'Internship', 
      value: stats.internship, 
      icon: <Briefcase size={24} />,
      suffix: ''
    },
    { 
      label: 'Year Student', 
      value: stats.year, 
      icon: <GraduationCap size={24} />,
      suffix: 'rd'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 relative">
        {/* Animated blob background */}
        <div className="absolute inset-0 overflow-hidden">
          <div 
            className="absolute w-96 h-96 bg-gradient-to-r from-blue-400/20 to-indigo-500/20 rounded-full blur-3xl animate-gradient"
            style={{
              top: '20%',
              left: '10%',
              animation: 'float 6s ease-in-out infinite'
            }}
          />
          <div 
            className="absolute w-80 h-80 bg-gradient-to-r from-indigo-400/15 to-violet-500/15 rounded-full blur-3xl animate-gradient"
            style={{
              bottom: '20%',
              right: '10%',
              animation: 'float 8s ease-in-out infinite 2s'
            }}
          />
        </div>

        <div className={`max-w-6xl mx-auto w-full text-center relative z-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Profile Image */}
          <div className="mb-8">
            <div className="inline-block p-2 rounded-full bg-gradient-to-r from-blue-500/20 to-indigo-500/20 backdrop-blur-lg border border-white/20 mb-6 animate-pulse-glow">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-400/30 to-indigo-500/30 flex items-center justify-center overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1566915896913-549d796d2166?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXZlbG9wZXIlMjBjb2RpbmclMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzU4NjcxMjcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Developer workspace"
                  className="w-28 h-28 rounded-full object-cover opacity-80"
                />
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="space-y-6 mb-12">
            <h1 className="text-white text-6xl md:text-8xl mb-6 tracking-tight animate-gradient bg-gradient-to-r from-white via-blue-200 to-indigo-200 bg-clip-text text-transparent">
              Neethish
            </h1>
            <p className="text-blue-200 text-xl md:text-2xl mb-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              CSE Student | Frontend Developer | Passionate About AI & Technology
            </p>
            <p className="text-white/70 text-lg max-w-4xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              Welcome to my digital portfolio. I'm a third-year Computer Science student passionate about creating 
              innovative solutions at the intersection of AI and web development.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-16 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <button
              onClick={() => onNavigate('projects')}
              className="group flex items-center space-x-3 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 hover:from-blue-500/30 hover:to-indigo-500/30 border border-blue-400/30 rounded-full px-8 py-4 text-blue-200 hover:text-white transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25"
            >
              <Code size={20} />
              <span>View Projects</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            
            <button className="group flex items-center space-x-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full px-8 py-4 text-white/80 hover:text-white transition-all duration-300 hover:scale-105 animate-pulse-glow">
              <Download size={20} />
              <span>Download Resume</span>
            </button>
          </div>
        </div>
      </section>

      {/* Navigation Cards Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-white text-4xl mb-4 animate-fade-in-up">Explore My Work</h2>
            <p className="text-white/70 text-lg animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              Discover my journey, skills, and projects
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {navigationItems.map((item, index) => (
              <GlassCard 
                key={item.id} 
                className={`group cursor-pointer hover:scale-105 transition-all duration-500 hover:bg-white/20 animate-fade-in-up`}
                style={{ animationDelay: `${0.2 + index * 0.1}s` }}
                onClick={() => onNavigate(item.id)}
              >
                <div className="text-center space-y-6 p-8">
                  <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br ${item.color} ${item.hoverColor} backdrop-blur-lg border border-white/30 group-hover:scale-110 transition-all duration-500 group-hover:rotate-3`}>
                    <div className="text-white">
                      {item.icon}
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <h3 className={`text-white text-xl ${item.textColor} transition-colors duration-300`}>
                      {item.title}
                    </h3>
                    <p className="text-white/70 group-hover:text-white/90 transition-colors duration-300">
                      {item.description}
                    </p>
                  </div>

                  <div className={`flex items-center justify-center space-x-2 text-white/60 ${item.textColor} transition-colors duration-300`}>
                    <span className="text-sm">Explore</span>
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Animated Stats Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {statsData.map((stat, index) => (
              <GlassCard 
                key={index} 
                className={`text-center py-8 hover:scale-105 transition-all duration-300 animate-fade-in-up`}
                style={{ animationDelay: `${0.8 + index * 0.1}s` }}
              >
                <div className="space-y-4">
                  <div className="flex justify-center text-blue-400">
                    {stat.icon}
                  </div>
                  <div className="text-white text-3xl animate-count-up">
                    {stat.value}{stat.suffix}
                  </div>
                  <div className="text-white/60 text-sm">
                    {stat.label}
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Preview */}
      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <GlassCard className="p-8 animate-fade-in-up" style={{ animationDelay: '1.2s' }}>
            <div className="space-y-6">
              <h2 className="text-white text-3xl">Let's Build Something Amazing</h2>
              <p className="text-white/70 leading-relaxed">
                I'm always excited to collaborate on innovative projects and explore new opportunities in technology.
              </p>
              <button
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 hover:from-blue-500/30 hover:to-indigo-500/30 border border-blue-400/30 rounded-full px-8 py-4 text-blue-200 hover:text-white transition-all duration-300 hover:scale-105"
              >
                <Mail size={18} />
                <span>Get In Touch</span>
              </button>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 text-center">
        <p className="text-white/50 hover:text-white/80 transition-colors duration-300 cursor-pointer">
          Made with ❤️ by <span className="text-blue-300 hover:text-blue-200">Neethish</span>
        </p>
      </footer>
    </div>
  );
}