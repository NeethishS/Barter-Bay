import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import GlassCard from './GlassCard';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-4xl mx-auto text-center">
        <GlassCard>
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="text-white text-4xl md:text-6xl tracking-tight">
                Neethish
              </h1>
              <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                Frontend Developer | CSE Student | Aspiring AI Engineer
              </p>
            </div>

            <div className="flex items-center justify-center space-x-6 pt-4">
              <a
                href="https://github.com/NeethishS"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-white transition-colors duration-300"
                aria-label="GitHub"
              >
                <Github size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/neethish-s-427207293?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-white transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="mailto:neethish2005@gmail.com"
                className="text-white/70 hover:text-white transition-colors duration-300"
                aria-label="Email"
              >
                <Mail size={24} />
              </a>
            </div>

            <div className="pt-8">
              <button
                onClick={() => {
                  const aboutSection = document.getElementById('about');
                  if (aboutSection) {
                    aboutSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="inline-flex items-center space-x-2 text-white/70 hover:text-white transition-colors duration-300"
              >
                <span>Explore my work</span>
                <ArrowDown size={20} className="animate-bounce" />
              </button>
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}