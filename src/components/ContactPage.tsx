import { ArrowLeft, Mail, MapPin, Phone, Send, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import GlassCard from './GlassCard';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';

interface ContactPageProps {
  onNavigate: (page: string) => void;
}

export default function ContactPage({ onNavigate }: ContactPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: <Mail size={24} />,
      title: 'Email',
      value: 'neethish2005@gmail.com',
      description: 'Send me an email anytime',
      link: 'mailto:neethish2005@gmail.com',
      color: 'from-emerald-500/20 to-teal-500/20'
    },
    {
      icon: <Phone size={24} />,
      title: 'LinkedIn',
      value: 'Professional Network',
      description: 'Connect with me professionally',
      link: 'https://www.linkedin.com/in/neethish-s-427207293?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
      color: 'from-teal-500/20 to-cyan-500/20'
    },
    {
      icon: <MapPin size={24} />,
      title: 'GitHub',
      value: 'Code Repository',
      description: 'Check out my projects',
      link: 'https://github.com/NeethishS',
      color: 'from-green-500/20 to-emerald-500/20'
    }
  ];

  const socialLinks = [
    {
      name: 'Resume',
      icon: '📄',
      url: 'https://drive.google.com/file/d/1cCXj3G5-GzUMrFuOwVbjr0AlXkTp6Kzz/view?usp=drivesdk',
      description: 'Download my resume'
    },
    {
      name: 'LinkedIn',
      icon: '💼',
      url: 'https://www.linkedin.com/in/neethish-s-427207293?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
      description: 'Professional profile'
    },
    {
      name: 'GitHub',
      icon: '💻',
      url: 'https://github.com/NeethishS',
      description: 'Code repositories'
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
              onClick={() => onNavigate('projects')}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-white transition-all duration-300"
            >
              Projects
            </button>
          </div>
        </div>

        {/* Page Title */}
        <div className="text-center mb-16">
          <h1 className="text-white text-4xl md:text-5xl mb-4">Get In Touch</h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Let's discuss your next project, collaboration opportunities, or internship possibilities
          </p>
        </div>

        {/* Contact Methods */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {contactInfo.map((contact, index) => (
            <a
              key={index}
              href={contact.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
            >
              <GlassCard className="text-center hover:scale-105 transition-all duration-300 hover:bg-white/20">
                <div className="space-y-4 p-6">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br ${contact.color} backdrop-blur-lg border border-white/30 group-hover:scale-110 transition-transform duration-300`}>
                    <div className="text-white">
                      {contact.icon}
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-white group-hover:text-emerald-200 transition-colors duration-300">
                      {contact.title}
                    </h3>
                    <p className="text-emerald-300 text-sm">{contact.value}</p>
                    <p className="text-white/60 text-sm">{contact.description}</p>
                  </div>

                  <div className="flex items-center justify-center space-x-1 text-white/40 group-hover:text-emerald-300 transition-colors duration-300">
                    <ExternalLink size={14} />
                  </div>
                </div>
              </GlassCard>
            </a>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <GlassCard>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-white text-xl">Send a Message</h3>
                <p className="text-white/60">
                  I'll get back to you as soon as possible
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="bg-white/5 border-white/20 text-white placeholder:text-white/50 focus:border-emerald-400/40"
                  />
                </div>

                <div>
                  <Input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="bg-white/5 border-white/20 text-white placeholder:text-white/50 focus:border-emerald-400/40"
                  />
                </div>
              </div>

              <div>
                <Input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="bg-white/5 border-white/20 text-white placeholder:text-white/50 focus:border-emerald-400/40"
                />
              </div>

              <div>
                <Textarea
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="bg-white/5 border-white/20 text-white placeholder:text-white/50 focus:border-emerald-400/40 resize-none"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/30 text-emerald-300 hover:text-emerald-200 transition-all duration-300"
              >
                <Send size={16} className="mr-2" />
                Send Message
              </Button>
            </form>
          </GlassCard>

          {/* Additional Info */}
          <div className="space-y-8">
            {/* About Contact */}
            <GlassCard>
              <div className="space-y-4">
                <h3 className="text-white text-xl">Let's Connect</h3>
                <p className="text-white/80 leading-relaxed">
                  I'm always excited to work on new projects, internships, and collaboration opportunities. 
                  Whether you have a question, want to discuss AI projects, or just want to connect, 
                  I'll try my best to get back to you!
                </p>
                
                <div className="space-y-3 pt-4">
                  <p className="text-white/70">
                    🎓 Currently pursuing Computer Science Engineering
                  </p>
                  <p className="text-white/70">
                    💼 Open to internship opportunities
                  </p>
                  <p className="text-white/70">
                    🚀 Passionate about AI and Frontend Development
                  </p>
                </div>
              </div>
            </GlassCard>

            {/* Quick Links */}
            <GlassCard>
              <div className="space-y-4">
                <h3 className="text-white text-xl">Quick Links</h3>
                <div className="space-y-3">
                  {socialLinks.map((link, index) => (
                    <a
                      key={index}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-all duration-300 group"
                    >
                      <div className="flex items-center space-x-3">
                        <span className="text-xl">{link.icon}</span>
                        <div>
                          <p className="text-white group-hover:text-emerald-200 transition-colors duration-300">
                            {link.name}
                          </p>
                          <p className="text-white/60 text-sm">{link.description}</p>
                        </div>
                      </div>
                      <ExternalLink size={16} className="text-white/40 group-hover:text-emerald-300 transition-colors duration-300" />
                    </a>
                  ))}
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
}