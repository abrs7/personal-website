import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CODE_SNIPPETS = [
  {
    language: 'Java',
    code: `// Event-Driven Microservices
@PostMapping("/api/v1/payments")
public ResponseEntity<Receipt> process(@Valid Request req) {
    // High-availability Spring Boot + Kafka
    return ResponseEntity.ok(paymentService.execute(req));
}`,
    description: 'M-PESA Backend Services'
  },
  {
    language: 'Python',
    code: `# Workflow Automation
async def automate_batch_pipeline():
    # 65+ Control-M jobs, 80% less manual work
    return await orchestrate_jobs()`,
    description: 'Process Automation'
  },
  {
    language: 'SQL',
    code: `-- Database Optimization
SELECT id, status FROM accounts
WHERE active = true
-- Serving 1,000,000+ active users`,
    description: 'Database Performance'
  }
];

const HeroSection = () => {
  const [currentCodeIndex, setCurrentCodeIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const currentSnippet = CODE_SNIPPETS[currentCodeIndex];
    const fullCode = currentSnippet?.code || '';
    let charIndex = 0;
    let cancelled = false;
    let timeoutId = null;

    setTypedText('');
    setIsTyping(true);

    const typeNext = () => {
      if (cancelled) return;
      if (charIndex < fullCode.length) {
        charIndex += 1;
        setTypedText(fullCode.slice(0, charIndex));
        timeoutId = window.setTimeout(typeNext, 45);
      } else {
        setIsTyping(false);
        timeoutId = window.setTimeout(() => {
          if (!cancelled) {
            setCurrentCodeIndex((prev) => (prev + 1) % CODE_SNIPPETS.length);
          }
        }, 2500);
      }
    };

    timeoutId = window.setTimeout(typeNext, 120);

    return () => {
      cancelled = true;
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, [currentCodeIndex]);

  const scrollToStats = () => {
    const el = document.getElementById('quick-stats');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[calc(100vh-6rem)] flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background-canvas to-brand-secondary py-16">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
            backgroundSize: '20px 20px'
          }}
        ></div>
      </div>

      {/* Floating Code Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 text-conversion-accent opacity-30 animate-pulse">
          <Icon name="Code" size={24} />
        </div>
        <div className="absolute top-40 right-20 text-trust-builder opacity-20 animate-bounce">
          <Icon name="Database" size={32} />
        </div>
        <div className="absolute bottom-40 left-20 text-cta opacity-25 animate-pulse">
          <Icon name="Server" size={28} />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <div className="mb-6">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-success/10 text-success border border-success/20">
                <div className="w-2 h-2 bg-success rounded-full mr-2 animate-pulse"></div>
                Available for opportunities
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Engineering
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-conversion-accent to-trust-builder">
                {' '}Solutions{' '}
              </span>
              That Scale
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground mb-8 leading-relaxed">
              Senior Backend Engineer specializing in Java &amp; Spring Boot, fintech systems,
              event-driven microservices, and workflow automation. Transforming complex
              business requirements into scalable, production-ready platforms.
            </p>

            {/* Key Metrics */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="text-center lg:text-left">
                <div className="text-2xl sm:text-3xl font-bold text-conversion-accent">1M+</div>
                <div className="text-sm text-muted-foreground">Active Users</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl sm:text-3xl font-bold text-trust-builder">50M+</div>
                <div className="text-sm text-muted-foreground">ETB Daily</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl sm:text-3xl font-bold text-cta">80%</div>
                <div className="text-sm text-muted-foreground">Less Manual Work</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/projects">
                <Button
                  variant="default"
                  size="lg"
                  iconName="Code"
                  iconPosition="left"
                  className="bg-cta hover:bg-cta/90 text-white glow-cta w-full sm:w-auto"
                >
                  View Projects
                </Button>
              </Link>
              <Link to="/contact">
                <Button
                  variant="outline"
                  size="lg"
                  iconName="Mail"
                  iconPosition="left"
                  className="border-conversion-accent text-conversion-accent hover:bg-conversion-accent/10 w-full sm:w-auto"
                >
                  Get In Touch
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Content - Code Editor Simulation */}
          <div className="relative">
            <div className="bg-card border border-border rounded-xl shadow-brand-strong overflow-hidden">
              {/* Editor Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-muted border-b border-border">
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1.5">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <span className="text-sm text-muted-foreground ml-3">
                    {CODE_SNIPPETS[currentCodeIndex]?.description}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-muted-foreground font-mono">
                    {CODE_SNIPPETS[currentCodeIndex]?.language}
                  </span>
                  <Icon name="Play" size={14} className="text-success" />
                </div>
              </div>

              {/* Code Content */}
              <div className="p-6 bg-background-canvas min-h-[200px] overflow-x-auto">
                <pre className="text-sm font-mono text-foreground leading-relaxed whitespace-pre-wrap">
                  <code>
                    {typedText}
                    {isTyping && <span className="animate-pulse text-conversion-accent">|</span>}
                  </code>
                </pre>
              </div>

              {/* Code Indicators */}
              <div className="flex justify-center space-x-2 py-3 bg-muted">
                {CODE_SNIPPETS.map((snippet, index) => (
                  <button
                    key={snippet.language}
                    type="button"
                    onClick={() => setCurrentCodeIndex(index)}
                    aria-label={`Show ${snippet.description} code snippet`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === currentCodeIndex
                        ? 'w-6 bg-conversion-accent'
                        : 'w-2 bg-border hover:bg-muted-foreground'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Tech Stack Icons */}
            <div className="hidden sm:block absolute -bottom-5 -right-4 bg-card border border-border rounded-lg p-3 shadow-brand">
              <div className="flex items-center space-x-3">
                <Icon name="Database" size={20} className="text-conversion-accent" />
                <Icon name="Server" size={20} className="text-trust-builder" />
                <Icon name="Code" size={20} className="text-cta" />
                <Icon name="Zap" size={20} className="text-warning" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        type="button"
        onClick={scrollToStats}
        aria-label="Scroll to stats"
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 animate-bounce p-2 text-muted-foreground hover:text-foreground transition-brand"
      >
        <Icon name="ChevronDown" size={24} />
      </button>
    </section>
  );
};

export default HeroSection;
