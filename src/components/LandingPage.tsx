import { ArrowRight, User, Briefcase, Mail, Code } from 'lucide-react';
import GlassCard from './GlassCard';

interface LandingPageProps {
  onNavigate: (page: string) => void;
}

export default function LandingPage({ onNavigate }: LandingPageProps) {
  const navigationItems = [
    {
      id: 'about',
      title: 'About Me',
      description: 'Learn about my journey and skills',
      icon: <User size={32} />,
      color: 'from-emerald-500/25 to-green-600/25',
      hoverColor: 'hover:from-emerald-400/30 hover:to-green-500/30',
      textColor: 'group-hover:text-emerald-200'
    },
    {
      id: 'projects',
      title: 'Projects',
      description: 'Explore my featured work',
      icon: <Code size={32} />,
      color: 'from-teal-500/25 to-cyan-600/25',
      hoverColor: 'hover:from-teal-400/30 hover:to-cyan-500/30',
      textColor: 'group-hover:text-teal-200'
    },
    {
      id: 'contact',
      title: 'Contact',
      description: 'Get in touch with me',
      icon: <Mail size={32} />,
      color: 'from-cyan-500/25 to-blue-600/25',
      hoverColor: 'hover:from-cyan-400/30 hover:to-blue-500/30',
      textColor: 'group-hover:text-cyan-200'
    }
  ];

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-6xl mx-auto w-full">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="mb-8">
            <div className="inline-block p-4 rounded-full bg-white/10 backdrop-blur-lg border border-white/20 mb-6">
              <Briefcase size={48} className="text-white" />
            </div>
            <h1 className="text-white text-5xl md:text-7xl mb-6 tracking-tight">
              Neethish
            </h1>
            <p className="text-white/80 text-xl md:text-2xl mb-4">
              Frontend Developer | CSE Student | Aspiring AI Engineer
            </p>
            <p className="text-white/60 text-lg max-w-3xl mx-auto leading-relaxed">
              Welcome to my digital portfolio. Discover my journey, explore my projects, 
              and let's connect for exciting opportunities in technology and innovation.
            </p>
          </div>
        </div>

        {/* Navigation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {navigationItems.map((item) => (
            <GlassCard 
              key={item.id} 
              className="group cursor-pointer hover:scale-105 transition-all duration-300 hover:bg-white/20"
              onClick={() => onNavigate(item.id)}
            >
              <div className="text-center space-y-6 p-6">
                <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br ${item.color} ${item.hoverColor} backdrop-blur-lg border border-white/30 group-hover:scale-110 transition-all duration-300`}>
                  <div className="text-white">
                    {item.icon}
                  </div>
                </div>
                
                <div className="space-y-2">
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

        {/* Name and Contact Section */}
        <div className="text-center">
          <GlassCard className="inline-block max-w-2xl">
            <div className="p-8 space-y-6">
              <div className="flex items-center justify-center mb-6">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-emerald-400/30 to-teal-400/30 backdrop-blur-lg border border-white/30 flex items-center justify-center">
                  <img
                    src="https://images.unsplash.com/photo-1566915896913-549d796d2166?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXZlbG9wZXIlMjBjb2RpbmclMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzU4NjcxMjcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Developer workspace"
                    className="w-20 h-20 rounded-full object-cover opacity-80"
                  />
                </div>
              </div>
              
              <div>
                <h2 className="text-white text-3xl mb-2">Neethish S</h2>
                <p className="text-emerald-300 text-lg mb-4">Frontend Developer & CSE Student</p>
                <p className="text-white/70 leading-relaxed">
                  Passionate about creating innovative solutions and exploring the endless possibilities of AI and web development.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4 pt-4">
                <button
                  onClick={() => onNavigate('contact')}
                  className="flex items-center space-x-2 bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/30 rounded-lg px-6 py-3 text-emerald-300 hover:text-emerald-200 transition-all duration-300"
                >
                  <Mail size={18} />
                  <span>Get In Touch</span>
                </button>
                <button
                  onClick={() => onNavigate('projects')}
                  className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg px-6 py-3 text-white/70 hover:text-white transition-all duration-300"
                >
                  <Code size={18} />
                  <span>View Projects</span>
                </button>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}