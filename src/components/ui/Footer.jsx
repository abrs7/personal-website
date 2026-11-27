import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../AppIcon';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', to: '/' },
    { name: 'About Me', to: '/about' },
    { name: 'Experience', to: '/experience' },
    { name: 'Projects', to: '/projects' },
    { name: 'Skills', to: '/skills' },
    { name: 'Contact', to: '/contact' },
  ];

  const socialLinks = [
    { name: 'GitHub', icon: 'Github', href: 'https://github.com/abrs7' },
    { name: 'LinkedIn', icon: 'Linkedin', href: 'https://linkedin.com/in/abraham-asrat' },
    { name: 'Email', icon: 'Mail', href: 'mailto:abraham.zena76@gmail.com' },
  ];

  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-flex items-center space-x-2.5 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">A</span>
              </div>
              <span className="text-xl font-bold text-foreground">Abraham Asrat</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              Backend Engineer &amp; Full-Stack Developer crafting scalable solutions
              for fintech and enterprise systems.
            </p>
            <div className="flex items-center space-x-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={social.name}
                  className="p-2 rounded-lg bg-muted/40 text-muted-foreground hover:text-foreground hover:bg-muted transition-brand"
                >
                  <Icon name={social.icon} size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <div className="grid grid-cols-2 gap-2">
              {quickLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="text-muted-foreground hover:text-foreground transition-brand text-sm py-0.5"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Get In Touch</h3>
            <div className="space-y-2">
              <p className="text-muted-foreground text-sm">
                Addis Ababa, Ethiopia • Remote-friendly
              </p>
              <p className="text-muted-foreground text-sm">
                EAT (UTC+3) • Flexible global hours
              </p>
              <div className="flex items-center space-x-2 pt-2">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                <span className="text-success text-sm font-medium">Currently Available</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Abraham Asrat. All rights reserved.
          </p>
          <p className="text-muted-foreground text-sm">
            Built with React &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
