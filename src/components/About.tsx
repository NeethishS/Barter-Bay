import { Code, Palette, Zap } from 'lucide-react';
import GlassCard from './GlassCard';

export default function About() {
  const skills = [
    {
      icon: <Code size={32} />,
      title: 'Development',
      description: 'Frontend & Backend development with modern frameworks and technologies.'
    },
    {
      icon: <Palette size={32} />,
      title: 'Design',
      description: 'UI/UX design with focus on user experience and visual aesthetics.'
    },
    {
      icon: <Zap size={32} />,
      title: 'Performance',
      description: 'Optimized solutions for speed, scalability, and best practices.'
    }
  ];

  return (
    <section id="about" className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-white text-3xl md:text-4xl mb-4">About Me</h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Passionate about creating digital experiences that make a difference
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <GlassCard>
            <div className="space-y-4">
              <h3 className="text-white text-xl">About Me</h3>
              <p className="text-white/80 leading-relaxed">
                I am Neethish, a third year Computer Science Engineering student at Sri Shakthi Institute of Engineering and Technology. I am passionate about AI, coding, and building smart solutions.
              </p>
              <p className="text-white/80 leading-relaxed">
                I am currently focused on strengthening my Python, DSA, and machine learning skills, and I have also started working on chatbot and NLP projects. I enjoy solving problems, learning new tools, and participating in challenges like hackathons. My goal is to gain hands on experience through internships and grow into a full-stack AI developer and Software Engineer.
              </p>
              <p className="text-white/80 leading-relaxed">
                When I'm not coding, you'll find me watching anime, playing sports, or gaming. I love exploring new technologies and staying up-to-date with the latest trends in AI and software engineering.
              </p>
            </div>
          </GlassCard>

          <GlassCard>
            <div className="space-y-4">
              <h3 className="text-white text-xl">Skills & Technologies</h3>
              <div className="grid grid-cols-2 gap-3">
                {['HTML', 'CSS', 'JavaScript', 'Python'].map((tech) => (
                  <div
                    key={tech}
                    className="bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-center text-white/80 text-sm"
                  >
                    {tech}
                  </div>
                ))}
              </div>
              <div className="mt-6 space-y-3">
                <div>
                  <h4 className="text-white text-sm mb-2">Education</h4>
                  <p className="text-white/80 text-sm">BE CSE, 3rd year</p>
                  <p className="text-white/70 text-xs">Sri Shakthi Institute of Engineering and Technology</p>
                </div>
                <div>
                  <h4 className="text-white text-sm mb-2">Experience</h4>
                  <p className="text-white/80 text-sm">Frontend Intern — IBM-EDUNET-AICTE (2025)</p>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <GlassCard key={index}>
              <div className="text-center space-y-4">
                <div className="text-white/80 flex justify-center">
                  {skill.icon}
                </div>
                <h3 className="text-white text-lg">{skill.title}</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  {skill.description}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}