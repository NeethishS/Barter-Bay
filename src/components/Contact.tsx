import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { useState } from 'react';
import GlassCard from './GlassCard';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: <Mail size={20} />,
      title: 'Email',
      value: 'neethish2005@gmail.com',
      link: 'mailto:neethish2005@gmail.com'
    },
    {
      icon: <Phone size={20} />,
      title: 'LinkedIn',
      value: 'Connect with me',
      link: 'https://www.linkedin.com/in/neethish-s-427207293?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app'
    },
    {
      icon: <MapPin size={20} />,
      title: 'GitHub',
      value: 'View my projects',
      link: 'https://github.com/NeethishS'
    }
  ];

  return (
    <section id="contact" className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-6xl mx-auto w-full">
        <div className="text-center mb-16">
          <h2 className="text-white text-3xl md:text-4xl mb-4">Get In Touch</h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Let's discuss your next project or collaboration opportunity
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Information */}
          <div className="space-y-6">
            <GlassCard>
              <div className="space-y-6">
                <h3 className="text-white text-xl">Let's Connect</h3>
                <p className="text-white/80 leading-relaxed">
                  I'm always excited to work on new projects, internships, and collaboration opportunities. 
                  Whether you have a question, want to discuss AI projects, or just want to connect, 
                  I'll try my best to get back to you!
                </p>
                
                <div className="mt-4">
                  <a
                    href="https://drive.google.com/file/d/1cCXj3G5-GzUMrFuOwVbjr0AlXkTp6Kzz/view?usp=drivesdk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg px-4 py-2 text-white/80 hover:text-white transition-all duration-300"
                  >
                    <span>📄</span>
                    <span>View Resume</span>
                  </a>
                </div>

                <div className="space-y-4">
                  {contactInfo.map((item, index) => (
                    <a
                      key={index}
                      href={item.link}
                      className="flex items-center space-x-3 text-white/70 hover:text-white transition-colors duration-300 group"
                    >
                      <div className="text-white/60 group-hover:text-white transition-colors duration-300">
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-white/60 text-sm">{item.title}</p>
                        <p className="text-white/80">{item.value}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Contact Form */}
          <GlassCard>
            <form onSubmit={handleSubmit} className="space-y-6">
              <h3 className="text-white text-xl">Send a Message</h3>
              
              <div className="space-y-4">
                <div>
                  <Input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="bg-white/5 border-white/20 text-white placeholder:text-white/50 focus:border-white/40"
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
                    className="bg-white/5 border-white/20 text-white placeholder:text-white/50 focus:border-white/40"
                  />
                </div>

                <div>
                  <Textarea
                    name="message"
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="bg-white/5 border-white/20 text-white placeholder:text-white/50 focus:border-white/40 resize-none"
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-all duration-300"
              >
                <Send size={16} className="mr-2" />
                Send Message
              </Button>
            </form>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}