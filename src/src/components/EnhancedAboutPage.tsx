import { ArrowLeft, MapPin, Calendar, GraduationCap, Briefcase, Code, Gamepad2, Trophy, Heart, ChevronRight, ExternalLink } from 'lucide-react';
import { useState, useEffect } from 'react';
import GlassCard from './GlassCard';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface EnhancedAboutPageProps {
  onNavigate: (page: string) => void;
}

export default function EnhancedAboutPage({ onNavigate }: EnhancedAboutPageProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const skills = [
    { name: 'HTML', level: 90, color: 'from-orange-500 to-red-500' },
    { name: 'CSS', level: 85, color: 'from-blue-500 to-indigo-500' },
    { name: 'JavaScript', level: 80, color: 'from-yellow-500 to-orange-500' },
    { name: 'Python', level: 75, color: 'from-green-500 to-teal-500' },
    { name: 'React', level: 70, color: 'from-cyan-500 to-blue-500' }
  ];

  const interests = [
    { name: 'Coding', icon: <Code size={24} />, color: 'from-blue-500/20 to-indigo-500/20' },
    { name: 'Anime', icon: <Heart size={24} />, color: 'from-pink-500/20 to-red-500/20' },
    { name: 'Sports', icon: <Trophy size={24} />, color: 'from-green-500/20 to-emerald-500/20' },
    { name: 'Gaming', icon: <Gamepad2 size={24} />, color: 'from-purple-500/20 to-violet-500/20' }
  ];

  const experience = [
    {
      title: 'Frontend Intern',
      company: 'IBM-EDUNET-AICTE',
      period: '2025',
      description: 'Gained hands-on experience in web development and modern frontend technologies, working on real-world projects and learning industry best practices.'
    }
  ];

  const education = [
    {
      degree: 'Bachelor of Engineering - Computer Science',
      institution: 'Sri Shakthi Institute of Engineering and Technology',
      period: '2023 - 2027',
      status: 'Third Year Student'
    }
  ];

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
              onClick={() => onNavigate('projects')}
              className="px-6 py-3 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-400/30 rounded-full text-blue-200 hover:text-white transition-all duration-300 hover:scale-105"
            >
              Projects
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-white/80 hover:text-white transition-all duration-300 hover:scale-105"
            >
              Contact
            </button>
          </div>
        </div>

        {/* Hero Section */}
        <div className={`text-center mb-16 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="relative inline-block mb-8">
            <div className="w-48 h-32 mx-auto rounded-xl overflow-hidden border border-white/20 shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1673885831398-9581891a3155?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXZlbG9wZXIlMjBjb2RpbmclMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzU4NjcxMjcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Computer Science Technology"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent" />
            </div>
            <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full animate-pulse"></div>
          </div>
          <h1 className="text-white text-4xl md:text-5xl mb-4 animate-gradient bg-gradient-to-r from-white via-blue-200 to-indigo-200 bg-clip-text text-transparent">
            About Me
          </h1>
          <p className="text-white/70 text-lg">Passionate about technology, innovation, and continuous learning</p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Personal Info */}
          <GlassCard className={`space-y-6 hover:scale-105 transition-all duration-500 animate-slide-in-left ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <h2 className="text-white text-2xl mb-6 flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"></div>
              <span>Personal Story</span>
            </h2>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-white/80 group hover:text-white transition-colors duration-300">
                <MapPin size={20} className="text-blue-400 group-hover:scale-110 transition-transform duration-300" />
                <span>Tamil Nadu, India</span>
              </div>
              
              <div className="flex items-center space-x-3 text-white/80 group hover:text-white transition-colors duration-300">
                <Calendar size={20} className="text-blue-400 group-hover:scale-110 transition-transform duration-300" />
                <span>Available for Opportunities</span>
              </div>

              {/* LeetCode Profile Link */}
              <a 
                href="https://leetcode.com/u/Neethish05/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-white/80 group hover:text-white transition-colors duration-300 hover:bg-white/10 rounded-lg p-2 -m-2"
              >
                <Code size={20} className="text-orange-400 group-hover:scale-110 transition-transform duration-300" />
                <span>LeetCode Profile</span>
                <ExternalLink size={16} className="opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
              </a>
            </div>

            <div className="space-y-4 text-white/80 leading-relaxed">
              <p>
                I'm <span className="text-blue-300 font-medium">Neethish</span>, a 3rd year BE CSE student at 
                <span className="text-blue-300 font-medium"> Sri Shakthi Institute of Engineering and Technology</span>. 
                Passionate about AI, software engineering, anime, sports, and gaming.
              </p>
              
              <p>
                My journey in technology is driven by curiosity and a desire to create innovative solutions 
                that make a difference. I love exploring the intersection of artificial intelligence and web development, 
                always eager to learn new technologies and tackle challenging problems.
              </p>
            </div>
          </GlassCard>

          {/* Skills */}
          <GlassCard className={`space-y-6 hover:scale-105 transition-all duration-500 animate-slide-in-right ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <h3 className="text-white text-2xl mb-6 flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full"></div>
              <span>Technical Skills</span>
            </h3>
            
            <div className="space-y-6">
              {skills.map((skill, index) => (
                <div key={skill.name} className="space-y-3 group">
                  <div className="flex justify-between items-center text-white/80">
                    <span className="group-hover:text-white transition-colors duration-300">{skill.name}</span>
                    <span className="text-blue-300">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
                    <div 
                      className={`bg-gradient-to-r ${skill.color} h-3 rounded-full transition-all duration-1000 hover:shadow-lg`}
                      style={{ 
                        width: `${skill.level}%`,
                        animationDelay: `${index * 0.2}s`
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Interests Section */}
        <div className={`mb-12 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h3 className="text-white text-2xl mb-8 text-center">Interests & Hobbies</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {interests.map((interest, index) => (
              <GlassCard 
                key={interest.name} 
                className={`text-center py-6 hover:scale-105 transition-all duration-300 group cursor-pointer animate-fade-in-up`}
                style={{ animationDelay: `${0.6 + index * 0.1}s` }}
              >
                <div className="space-y-4">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br ${interest.color} border border-white/20 group-hover:scale-110 transition-transform duration-300`}>
                    <div className="text-white group-hover:rotate-12 transition-transform duration-300">
                      {interest.icon}
                    </div>
                  </div>
                  <h4 className="text-white group-hover:text-blue-200 transition-colors duration-300">
                    {interest.name}
                  </h4>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Experience & Education */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Experience */}
          <GlassCard className={`space-y-6 hover:scale-105 transition-all duration-500 animate-slide-in-left delay-600 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <div className="flex items-center space-x-3 mb-6">
              <Briefcase size={24} className="text-blue-400" />
              <h3 className="text-white text-xl">Experience</h3>
            </div>
            
            <div className="space-y-6">
              {experience.map((exp, index) => (
                <div key={index} className="relative pl-6 group">
                  <div className="absolute left-0 top-0 w-2 h-2 bg-blue-400 rounded-full group-hover:scale-150 transition-transform duration-300"></div>
                  <div className="absolute left-0.5 top-2 w-0.5 h-full bg-gradient-to-b from-blue-400 to-transparent"></div>
                  
                  <div className="space-y-2">
                    <h4 className="text-white group-hover:text-blue-200 transition-colors duration-300">{exp.title}</h4>
                    <p className="text-blue-300 flex items-center space-x-2">
                      <span>{exp.company}</span>
                      <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                    </p>
                    <p className="text-white/60 text-sm">{exp.period}</p>
                    <p className="text-white/80 text-sm leading-relaxed group-hover:text-white transition-colors duration-300">
                      {exp.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Education */}
          <GlassCard className={`space-y-6 hover:scale-105 transition-all duration-500 animate-slide-in-right delay-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <div className="flex items-center space-x-3 mb-6">
              <GraduationCap size={24} className="text-blue-400" />
              <h3 className="text-white text-xl">Education</h3>
            </div>
            
            <div className="space-y-6">
              {education.map((edu, index) => (
                <div key={index} className="relative pl-6 group">
                  <div className="absolute left-0 top-0 w-2 h-2 bg-indigo-400 rounded-full group-hover:scale-150 transition-transform duration-300"></div>
                  <div className="absolute left-0.5 top-2 w-0.5 h-full bg-gradient-to-b from-indigo-400 to-transparent"></div>
                  
                  <div className="space-y-2">
                    <h4 className="text-white group-hover:text-indigo-200 transition-colors duration-300">{edu.degree}</h4>
                    <p className="text-indigo-300 flex items-center space-x-2">
                      <span>{edu.institution}</span>
                      <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                    </p>
                    <p className="text-white/60 text-sm">{edu.period}</p>
                    <p className="text-white/80 text-sm group-hover:text-white transition-colors duration-300">{edu.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}