import { Github, ExternalLink, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Hero() {
  const techStack = [
    { name: 'Python', icon: '🐍' },
    { name: 'JavaScript', icon: '⚡' },
    { name: 'React', icon: '⚛️' },
    { name: 'Next.js', icon: '▲' },
    { name: 'Node.js', icon: '🟢' },
    { name: 'Machine Learning', icon: '🤖' },
    { name: 'Deep Learning', icon: '🧠' },
    { name: 'NLP', icon: '📝' },
    { name: 'Agentic AI', icon: '🤖' },
    { name: 'REST API', icon: '🔌' },
    { name: 'Java', icon: '☕' },
    { name: 'Kotlin', icon: '🎯' },
    { name: 'SQL', icon: '🗄️' },
    { name: 'MongoDB', icon: '🍃' },
    { name: 'Docker', icon: '🐳' },
    { name: 'Kubernetes', icon: '☸️' },
    { name: 'Streamlit', icon: '🎈' },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with subtle grid */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(/manus-storage/hero-bg_3f34e741.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 bg-black/40 z-0" />

      {/* Content */}
      <div className="relative z-10 container max-w-6xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div className="animate-in space-y-8">
            {/* Logo + Name */}
            <div className="flex items-center gap-4 mb-8">
              <img
                src="/manus-storage/logo-mark_f3d32ee1.png"
                alt="Shahzaman Ahmad"
                className="w-12 h-12"
              />
              <h1 className="text-5xl md:text-6xl font-bold text-white">
                Shahzaman Ahmad
              </h1>
            </div>

            {/* Tagline */}
            <p className="text-xl md:text-2xl text-gray-300 max-w-2xl leading-relaxed">
              AI/ML engineer and full-stack developer passionate about building intelligent applications.
              <span className="text-accent-glow ml-2">Solving real-world problems through code and machine learning.</span>
            </p>

            {/* Tech Stack */}
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-widest text-gray-400">Tech Stack</p>
              <div className="flex flex-wrap gap-3">
                {techStack.map((tech) => (
                  <div
                    key={tech.name}
                    className="px-4 py-2 bg-card border border-border rounded-md hover:border-accent-glow transition-all duration-200 flex items-center gap-2"
                  >
                    <span className="text-lg">{tech.icon}</span>
                    <span className="text-sm font-medium text-foreground">{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-8">
              <a href="https://github.com/shazam16" target="_blank" rel="noopener noreferrer">
                <Button
                  variant="default"
                  size="lg"
                  className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2"
                >
                  <Github className="w-5 h-5" />
                  View on GitHub
                </Button>
              </a>
              <a href="#projects">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-accent text-accent hover:bg-accent/10 gap-2"
                >
                  <ExternalLink className="w-5 h-5" />
                  Explore Projects
                </Button>
              </a>
              <a href="/resume.pdf" download>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-accent text-accent hover:bg-accent/10 gap-2"
                >
                  <Download className="w-5 h-5" />
                  Download Resume
                </Button>
              </a>
            </div>
          </div>

          {/* Right: Profile Photo */}
          <div className="hidden md:flex justify-center items-center animate-in">
            <div className="relative">
              {/* Glow effect background */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/30 to-accent/10 rounded-2xl blur-2xl" />
              {/* Photo container */}
              <div className="relative bg-card border-2 border-accent/50 rounded-2xl overflow-hidden shadow-2xl shadow-accent/20 hover:shadow-accent/40 transition-shadow duration-300">
                <img
                  src="/manus-storage/1000016746_614a8565.webp"
                  alt="Shahzaman Ahmad"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="text-accent text-sm">↓ Scroll to explore</div>
      </div>
    </section>
  );
}
