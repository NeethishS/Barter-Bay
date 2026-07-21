import { ArrowLeft, MapPin, Calendar, GraduationCap, Briefcase } from 'lucide-react';
import GlassCard from './GlassCard';

interface AboutPageProps {
  onNavigate: (page: string) => void;
}

export default function AboutPage({ onNavigate }: AboutPageProps) {
  const skills = [
    { name: 'HTML', level: 90 },
    { name: 'CSS', level: 85 },
    { name: 'JavaScript', level: 80 },
    { name: 'Python', level: 75 },
    { name: 'React', level: 70 }
  ];

  const experience = [
    {
      title: 'Frontend Intern',
      company: 'IBM-EDUNET-AICTE',
      period: '2024',
      description: 'Gained hands-on experience in web development and modern frontend technologies.'
    }
  ];

  const education = [
    {
      degree: 'Bachelor of Engineering - Computer Science',
      institution: 'Sri Shakthi Institute of Engineering and Technology',
      period: '2022 - 2026',
      status: 'Third Year Student'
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
              onClick={() => onNavigate('projects')}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-white transition-all duration-300"
            >
              Projects
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-white transition-all duration-300"
            >
              Contact
            </button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="text-center mb-12">
          <GlassCard className="inline-block">
            <div className="p-6">
              <div className="w-48 h-32 mx-auto mb-4 rounded-lg overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1673885831398-9581891a3155?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMHNjaWVuY2UlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc1ODcyMTg3OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Computer Science Technology"
                  className="w-full h-full object-cover"
                />
              </div>
              <h1 className="text-white text-3xl md:text-4xl mb-2">My Journey</h1>
              <p className="text-white/70">Exploring the world of technology and innovation</p>
            </div>
          </GlassCard>
        </div>

        {/* About Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Personal Info */}
          <GlassCard className="space-y-6">
            <h2 className="text-white text-2xl mb-6">About Me</h2>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-white/80">
                <MapPin size={20} className="text-emerald-400" />
                <span>Tamil Nadu, India</span>
              </div>
              
              <div className="flex items-center space-x-3 text-white/80">
                <Calendar size={20} className="text-emerald-400" />
                <span>Available for Internships</span>
              </div>
            </div>

            <p className="text-white/80 leading-relaxed">
              I'm a passionate third-year Computer Science Engineering student at Sri Shakthi Institute 
              of Engineering and Technology. My journey in technology is driven by curiosity and a 
              desire to create innovative solutions that make a difference.
            </p>

            <p className="text-white/80 leading-relaxed">
              With experience as a Frontend Intern at IBM-EDUNET-AICTE, I've developed strong skills 
              in web development and have a growing interest in AI engineering. I enjoy building 
              user-friendly applications and exploring the intersection of design and functionality.
            </p>
          </GlassCard>

          {/* Skills */}
          <GlassCard className="space-y-6">
            <h3 className="text-white text-xl mb-6">Technical Skills</h3>
            
            <div className="space-y-4">
              {skills.map((skill) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between text-white/80">
                    <span>{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-emerald-500 to-teal-500 h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Experience & Education */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Experience */}
          <GlassCard className="space-y-6">
            <div className="flex items-center space-x-3 mb-6">
              <Briefcase size={24} className="text-emerald-400" />
              <h3 className="text-white text-xl">Experience</h3>
            </div>
            
            <div className="space-y-6">
              {experience.map((exp, index) => (
                <div key={index} className="border-l-2 border-emerald-400/30 pl-4 space-y-2">
                  <h4 className="text-white">{exp.title}</h4>
                  <p className="text-emerald-300">{exp.company}</p>
                  <p className="text-white/60 text-sm">{exp.period}</p>
                  <p className="text-white/80 text-sm leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Education */}
          <GlassCard className="space-y-6">
            <div className="flex items-center space-x-3 mb-6">
              <GraduationCap size={24} className="text-emerald-400" />
              <h3 className="text-white text-xl">Education</h3>
            </div>
            
            <div className="space-y-6">
              {education.map((edu, index) => (
                <div key={index} className="border-l-2 border-emerald-400/30 pl-4 space-y-2">
                  <h4 className="text-white">{edu.degree}</h4>
                  <p className="text-emerald-300">{edu.institution}</p>
                  <p className="text-white/60 text-sm">{edu.period}</p>
                  <p className="text-white/80 text-sm">{edu.status}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}