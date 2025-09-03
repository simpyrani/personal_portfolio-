import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, ChevronDown, Download, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Home = () => {
  return (
    <div className="min-h-screen bg-hero-gradient relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,_#38BDF8_0%,_transparent_50%),radial-gradient(circle_at_75%_75%,_#3B82F6_0%,_transparent_50%)]" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 container-custom section-padding">
        <div className="flex flex-col lg:flex-row items-center justify-between min-h-[80vh] pt-16">
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left mb-12 lg:mb-0">
            <div className="animate-fadeInUp">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-poppins font-bold mb-6">
                <span className="text-portfolio-text">Hi, I'm </span>
                <span className="gradient-text">Simpy Rani</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-portfolio-text-secondary mb-8 max-w-2xl">
                Full-Stack Developer • Aspiring Technical Analyst • Data Scientist 
              </p>
              
              <p className="text-lg text-portfolio-text-secondary mb-12 max-w-2xl leading-relaxed">
                Motivated and results-driven individual with a strong foundation in data science, machine learning, and software development. 
                Currently pursuing B.Tech in Electronics and Computer Engineering at VIT Chennai, passionate about driving impactful solutions with innovative, data-driven approaches.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
                <Link to="/resume">
                  <Button className="btn-primary group">
                    <Download className="mr-2 h-5 w-5 group-hover:animate-bounce" />
                    View Resume
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button className="btn-secondary group">
                    <MessageSquare className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                    Contact Me
                  </Button>
                </Link>
              </div>

              {/* Social Links */}
              <div className="flex justify-center lg:justify-start space-x-6">
                <a
                  href="https://github.com/simpyrani"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-portfolio-text-secondary hover:text-portfolio-accent transition-all duration-300 hover:scale-110"
                >
                  <Github size={28} />
                </a>
                <a
                  href="https://linkedin.com/in/simpy-rani-084b21"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-portfolio-text-secondary hover:text-portfolio-accent transition-all duration-300 hover:scale-110"
                >
                  <Linkedin size={28} />
                </a>
                <a
                  href="mailto:simpyrani3@gmail.com"
                  className="text-portfolio-text-secondary hover:text-portfolio-accent transition-all duration-300 hover:scale-110"
                >
                  <Mail size={28} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Content - Profile Image */}
          <div className="flex-1 flex justify-center lg:justify-end animate-fadeInUp stagger-2">
            <div className="relative">
              <div className="w-80 h-80 md:w-96 md:h-96 rounded-full bg-gradient-to-br from-portfolio-accent to-blue-600 p-1 animate-float">
                <div className="w-full h-full rounded-full bg-portfolio-dark overflow-hidden">
                  <img 
                    src="/profile.png"
                    alt="Simpy Rani Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-portfolio-accent rounded-full animate-pulse" />
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
              <div className="absolute top-1/2 -left-8 w-4 h-4 bg-purple-400 rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="text-portfolio-text-secondary" size={32} />
        </div>
      </div>

      {/* Skills Preview Section */}
      <div className="relative z-10 container-custom pb-20">
        <div className="glass-effect rounded-2xl p-8 animate-fadeInUp stagger-3">
          <h3 className="text-2xl font-poppins font-semibold text-center mb-8 gradient-text">
            Core Technologies
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              'Python', 'JavaScript', 'TensorFlow', 'PyTorch', 'React.js', 'Node.js', 
              'Machine Learning', 'Deep Learning', 'AWS', 'Microsoft Azure', 'MongoDB', 'OpenCV'
            ].map((skill, index) => (
              <span
                key={skill}
                className="skill-badge animate-fadeInUp"
                style={{ animationDelay: `${0.1 * index}s` }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
