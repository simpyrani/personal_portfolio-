
import { ExternalLink, Github, Code, Database, Brain, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Projects = () => {
  const projects = [
    {
      title: "End to End Face Authentication System",
      description: "Built a secure face authentication system using modern frameworks with AWS S3 for image storage and DeepFace for real-time verification, ensuring robust security and scalability.",
      technologies: ["Next.js", "AWS S3", "DeepFace", "FastAPI", "Python", "Computer Vision"],
      features: [
        "Real-time face detection and verification",
        "Secure cloud storage with AWS S3",
        "RESTful API with FastAPI backend",
        "Modern web interface with Next.js",
        "High accuracy face matching algorithms"
      ],
      icon: Shield,
      color: "from-green-400 to-emerald-600",
      github: "https://github.com/simpyrani/face-auth",
      demo: "https://face-auth-demo.vercel.app",
      image: "https://analyticsindiamag.com/wp-content/uploads/2020/04/Learn-Facial-Recognition-scaled.jpg"
    },
    {
      title: "Automated Attendance Monitoring System",
      description: "Built a deep learning-based facial recognition system using FaceNet and SVM to automate classroom attendance with 91% accuracy. Included preprocessing, augmentation, and Excel logging.",
      technologies: ["Python", "OpenCV", "FaceNet", "SVM", "NumPy", "Pandas"],
      features: [
        "91% accuracy in facial recognition",
        "Automated attendance logging to Excel",
        "Image preprocessing and augmentation",
        "Works reliably in varied lighting conditions",
        "Optimized for low-end hardware"
      ],
      icon: Brain,
      color: "from-blue-400 to-indigo-600",
      github: "https://github.com/simpyrani/attendance-system",
      demo: "https://attendance-demo.herokuapp.com",
      image: "https://computronicslab.com/wp-content/uploads/2025/04/Smart-Attendance-System-using-Face-Recognition.png"
    },
    {
      title: "Secure Loan Prediction System",
      description: "Developed a secure loan prediction system using Homomorphic Encryption and TenSEAL to compute on encrypted data. Implemented encrypted logistic regression ensuring complete data privacy.",
      technologies: ["Python", "Microsoft SEAL", "Homomorphic Encryption (BFV)", "TenSEAL", "Scikit-learn"],
      features: [
        "Privacy-preserving machine learning",
        "Homomorphic encryption for data security",
        "Encrypted logistic regression model",
        "Secure cloud deployment capabilities",
        "Advanced key management system"
      ],
      icon: Database,
      color: "from-purple-400 to-pink-600",
      github: "https://github.com/simpyrani/secure-loan-prediction",
      image: "https://miro.medium.com/v2/resize:fit:1280/0*t1-KWImAActqe79N"
    },
    {
      title: "Personal Portfolio Website",
      description: "Developed a responsive personal portfolio website to showcase academic background, projects, and contact information with modern design and interactive elements.",
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Bootstrap", "Tailwind CSS"],
      features: [
        "Fully responsive modern design",
        "Interactive UI components",
        "Contact form with backend integration",
        "Project showcase with filtering",
        "SEO optimized and fast loading"
      ],
      icon: Code,
      color: "from-orange-400 to-red-600",
      github: "https://github.com/simpyrani/portfolio",
      demo: "https://simpyrani.vercel.app",
      image: "https://static.resumegiants.com/wp-content/uploads/sites/25/2022/06/09105622/Professional-portfolio-736x414.webp"
    }
  ];

  return (
    <div className="pt-16 section-padding">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16 animate-fadeInUp">
          <h1 className="text-4xl md:text-5xl font-poppins font-bold mb-6">
            My <span className="gradient-text">Projects</span>
          </h1>
          <p className="text-xl text-portfolio-text-secondary max-w-3xl mx-auto leading-relaxed">
            A comprehensive showcase of my technical projects spanning AI/ML, web development, and innovative solutions. 
            Each project demonstrates practical application of cutting-edge technologies to solve real-world problems.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`glass-effect rounded-2xl overflow-hidden hover-glow animate-fadeInUp stagger-${index + 1} group`}
            >
              <div className="grid lg:grid-cols-2 gap-0">
                {/* Project Image */}
                <div className="relative overflow-hidden h-64 lg:h-auto">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-20`} />
                  <div className="absolute top-4 left-4 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                    <project.icon className="text-white" size={24} />
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-8">
                  <h3 className="text-2xl font-poppins font-bold text-portfolio-text mb-4">
                    {project.title}
                  </h3>
                  
                  <p className="text-portfolio-text-secondary mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-portfolio-accent mb-3 uppercase tracking-wide">
                      Key Features
                    </h4>
                    <ul className="space-y-2">
                      {project.features.slice(0, 3).map((feature, featureIndex) => (
                        <li key={featureIndex} className="text-sm text-portfolio-text-secondary flex items-start">
                          <span className="w-1.5 h-1.5 bg-portfolio-accent rounded-full mt-2 mr-3 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="mb-8">
                    <h4 className="text-sm font-semibold text-portfolio-accent mb-3 uppercase tracking-wide">
                      Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-portfolio-accent/10 text-portfolio-accent text-xs rounded-full border border-portfolio-accent/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary flex items-center text-sm"
                    >
                      <Github size={16} className="mr-2" />
                      View Code
                    </a>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary flex items-center text-sm"
                      >
                        <ExternalLink size={16} className="mr-2" />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 animate-fadeInUp">
          <div className="glass-effect rounded-2xl p-8">
            <h2 className="text-2xl font-poppins font-semibold mb-4 gradient-text">
              Interested in Collaboration?
            </h2>
            <p className="text-portfolio-text-secondary mb-6 max-w-2xl mx-auto">
              I'm always open to discussing new projects, innovative ideas, or opportunities to contribute 
              to impactful solutions in data science and machine learning.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="btn-primary">
                Let's Work Together
              </a>
              <a href="https://github.com/simpyrani" target="_blank" rel="noopener noreferrer" className="btn-secondary">
                View All Projects
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
