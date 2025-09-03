
import { Github, Linkedin, Mail, Heart } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/simpyrani",
      label: "GitHub"
    },
    {
      icon: Linkedin,
      href: "https://linkedin.com/in/simpyrani",
      label: "LinkedIn"
    },
    {
      icon: Mail,
      href: "mailto:simpyrani3@gmail.com",
      label: "Email"
    }
  ];

  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Projects', href: '/projects' },
    { name: 'Resume', href: '/resume' },
    { name: 'Contact', href: '/contact' }
  ];

  return (
    <footer className="bg-portfolio-primary border-t border-portfolio-accent/20">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-poppins font-bold gradient-text">
              Simpy Rani
            </h3>
            <p className="text-portfolio-text-secondary leading-relaxed">
              AI Enthusiast, Full-Stack Developer, and Data Scientist passionate about creating innovative solutions 
              that make a difference.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 glass-effect rounded-lg flex items-center justify-center hover:bg-portfolio-accent/20 transition-all duration-300 hover:scale-110"
                  aria-label={social.label}
                >
                  <social.icon className="text-portfolio-text-secondary hover:text-portfolio-accent transition-colors" size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-poppins font-semibold text-portfolio-text">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-portfolio-text-secondary hover:text-portfolio-accent transition-colors duration-300 block py-1"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-poppins font-semibold text-portfolio-text">
              Get In Touch
            </h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Mail size={16} className="text-portfolio-accent" />
                <a
                  href="mailto:simpyrani3@gmail.com"
                  className="text-portfolio-text-secondary hover:text-portfolio-accent transition-colors"
                >
                  simpyrani3@gmail.com
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-4 h-4 flex items-center justify-center">📍</span>
                <span className="text-portfolio-text-secondary">Chennai, India</span>
              </div>
            </div>
            <div className="pt-4">
              <a
                href="/contact"
                className="btn-primary text-sm px-6 py-2 inline-block"
              >
                Let's Connect
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-portfolio-accent/20 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2 text-portfolio-text-secondary">
              <span>© {currentYear} Simpy Rani. All rights reserved.</span>
            </div>
            <div className="flex items-center space-x-2 text-portfolio-text-secondary">
              <span>Designed & Developed with</span>
              <Heart size={16} className="text-red-500 animate-pulse" />
              <span>by Simpy Rani</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
