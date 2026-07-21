import { ArrowLeft, Mail, Phone, MapPin, Send, Linkedin, Github, ExternalLink, CheckCircle, AlertCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import GlassCard from './GlassCard';
import { toast } from 'sonner@2.0.3';

interface EnhancedContactPageProps {
  onNavigate: (page: string) => void;
}

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function EnhancedContactPage({ onNavigate }: EnhancedContactPageProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error('Please fix the errors in the form');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      toast.success('Message sent successfully! I\'ll get back to you soon.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const contactInfo = [
    {
      icon: <Mail size={24} />,
      label: 'Email',
      value: 'neethish@example.com',
      action: 'mailto:neethish@example.com',
      color: 'from-blue-500/20 to-indigo-500/20'
    },
    {
      icon: <Phone size={24} />,
      label: 'Phone',
      value: '+91 XXXXX XXXXX',
      action: 'tel:+91XXXXXXXXX',
      color: 'from-green-500/20 to-emerald-500/20'
    },
    {
      icon: <MapPin size={24} />,
      label: 'Location',
      value: 'Tamil Nadu, India',
      action: '#',
      color: 'from-purple-500/20 to-violet-500/20'
    }
  ];

  const socialLinks = [
    {
      name: 'LinkedIn',
      icon: <Linkedin size={24} />,
      url: 'https://linkedin.com/in/neethish',
      color: 'hover:text-blue-400',
      bgColor: 'hover:bg-blue-500/20'
    },
    {
      name: 'GitHub',
      icon: <Github size={24} />,
      url: 'https://github.com/NeethishS',
      color: 'hover:text-gray-300',
      bgColor: 'hover:bg-gray-500/20'
    },
    {
      name: 'Email',
      icon: <Mail size={24} />,
      url: 'mailto:neethish@example.com',
      color: 'hover:text-indigo-400',
      bgColor: 'hover:bg-indigo-500/20'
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
              onClick={() => onNavigate('about')}
              className="px-6 py-3 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-400/30 rounded-full text-blue-200 hover:text-white transition-all duration-300 hover:scale-105"
            >
              About
            </button>
            <button
              onClick={() => onNavigate('projects')}
              className="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-white/80 hover:text-white transition-all duration-300 hover:scale-105"
            >
              Projects
            </button>
          </div>
        </div>

        {/* Page Title */}
        <div className={`text-center mb-16 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="text-white text-4xl md:text-5xl mb-4 animate-gradient bg-gradient-to-r from-white via-blue-200 to-indigo-200 bg-clip-text text-transparent">
            Let's Connect
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            I'm always excited to discuss new opportunities, collaborate on projects, or just have a chat about technology
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className={`space-y-8 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <GlassCard className="p-8">
              <h2 className="text-white text-2xl mb-6 flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"></div>
                <span>Get In Touch</span>
              </h2>
              
              <p className="text-white/80 leading-relaxed mb-8">
                Whether you're looking for a passionate developer for your team, want to collaborate on an exciting project, 
                or just want to discuss the latest in AI and web development, I'd love to hear from you!
              </p>

              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <a
                    key={index}
                    href={info.action}
                    className="group flex items-center space-x-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105"
                  >
                    <div className={`flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br ${info.color} border border-white/20 group-hover:scale-110 transition-transform duration-300`}>
                      <div className="text-white">
                        {info.icon}
                      </div>
                    </div>
                    <div>
                      <div className="text-white/60 text-sm">{info.label}</div>
                      <div className="text-white group-hover:text-blue-200 transition-colors duration-300">
                        {info.value}
                      </div>
                    </div>
                    <ExternalLink size={16} className="text-white/40 group-hover:text-white/80 ml-auto transition-colors duration-300" />
                  </a>
                ))}
              </div>
            </GlassCard>

            {/* Social Links */}
            <GlassCard className="p-8">
              <h3 className="text-white text-xl mb-6">Follow Me</h3>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex items-center justify-center w-12 h-12 rounded-full bg-white/10 border border-white/20 text-white/70 transition-all duration-300 hover:scale-110 ${social.color} ${social.bgColor}`}
                    title={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </GlassCard>
          </div>

          {/* Contact Form */}
          <div className={`transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <GlassCard className="p-8">
              <h2 className="text-white text-2xl mb-6 flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full"></div>
                <span>Send a Message</span>
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
                <div>
                  <label className="block text-white/80 mb-2">Name *</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                      className={`w-full px-4 py-3 bg-white/10 border rounded-xl text-white placeholder-white/50 transition-all duration-300 focus:outline-none focus:scale-105 ${
                        errors.name ? 'border-red-400/50 focus:border-red-400' : 
                        focusedField === 'name' ? 'border-blue-400/50 focus:border-blue-400' : 'border-white/20'
                      }`}
                      placeholder="Your full name"
                    />
                    {focusedField === 'name' && (
                      <div className="absolute inset-0 -z-10 bg-blue-400/20 rounded-xl blur-sm animate-pulse"></div>
                    )}
                  </div>
                  {errors.name && (
                    <div className="flex items-center space-x-2 text-red-400 text-sm mt-2">
                      <AlertCircle size={16} />
                      <span>{errors.name}</span>
                    </div>
                  )}
                </div>

                {/* Email Field */}
                <div>
                  <label className="block text-white/80 mb-2">Email *</label>
                  <div className="relative">
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      className={`w-full px-4 py-3 bg-white/10 border rounded-xl text-white placeholder-white/50 transition-all duration-300 focus:outline-none focus:scale-105 ${
                        errors.email ? 'border-red-400/50 focus:border-red-400' : 
                        focusedField === 'email' ? 'border-blue-400/50 focus:border-blue-400' : 'border-white/20'
                      }`}
                      placeholder="your.email@example.com"
                    />
                    {focusedField === 'email' && (
                      <div className="absolute inset-0 -z-10 bg-blue-400/20 rounded-xl blur-sm animate-pulse"></div>
                    )}
                  </div>
                  {errors.email && (
                    <div className="flex items-center space-x-2 text-red-400 text-sm mt-2">
                      <AlertCircle size={16} />
                      <span>{errors.email}</span>
                    </div>
                  )}
                </div>

                {/* Subject Field */}
                <div>
                  <label className="block text-white/80 mb-2">Subject *</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => handleInputChange('subject', e.target.value)}
                      onFocus={() => setFocusedField('subject')}
                      onBlur={() => setFocusedField(null)}
                      className={`w-full px-4 py-3 bg-white/10 border rounded-xl text-white placeholder-white/50 transition-all duration-300 focus:outline-none focus:scale-105 ${
                        errors.subject ? 'border-red-400/50 focus:border-red-400' : 
                        focusedField === 'subject' ? 'border-blue-400/50 focus:border-blue-400' : 'border-white/20'
                      }`}
                      placeholder="What's this about?"
                    />
                    {focusedField === 'subject' && (
                      <div className="absolute inset-0 -z-10 bg-blue-400/20 rounded-xl blur-sm animate-pulse"></div>
                    )}
                  </div>
                  {errors.subject && (
                    <div className="flex items-center space-x-2 text-red-400 text-sm mt-2">
                      <AlertCircle size={16} />
                      <span>{errors.subject}</span>
                    </div>
                  )}
                </div>

                {/* Message Field */}
                <div>
                  <label className="block text-white/80 mb-2">Message *</label>
                  <div className="relative">
                    <textarea
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      onFocus={() => setFocusedField('message')}
                      onBlur={() => setFocusedField(null)}
                      rows={5}
                      className={`w-full px-4 py-3 bg-white/10 border rounded-xl text-white placeholder-white/50 transition-all duration-300 focus:outline-none focus:scale-105 resize-none ${
                        errors.message ? 'border-red-400/50 focus:border-red-400' : 
                        focusedField === 'message' ? 'border-blue-400/50 focus:border-blue-400' : 'border-white/20'
                      }`}
                      placeholder="Tell me about your project, idea, or just say hello!"
                    />
                    {focusedField === 'message' && (
                      <div className="absolute inset-0 -z-10 bg-blue-400/20 rounded-xl blur-sm animate-pulse"></div>
                    )}
                  </div>
                  {errors.message && (
                    <div className="flex items-center space-x-2 text-red-400 text-sm mt-2">
                      <AlertCircle size={16} />
                      <span>{errors.message}</span>
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group w-full flex items-center justify-center space-x-3 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 hover:from-blue-500/30 hover:to-indigo-500/30 border border-blue-400/30 rounded-xl px-8 py-4 text-blue-200 hover:text-white transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed animate-pulse-glow"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-blue-300 border-t-transparent rounded-full animate-spin"></div>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
}