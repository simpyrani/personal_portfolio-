import { Download, ExternalLink, Calendar, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Resume = () => {
  const handleDownload = () => {
    // Create a link element and trigger download
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Simpy_Rani_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleOpenNewTab = () => {
    window.open('/resume.pdf', '_blank');
  };

  return (
    <div className="pt-16 section-padding">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12 animate-fadeInUp">
          <h1 className="text-4xl md:text-5xl font-poppins font-bold mb-6">
            My <span className="gradient-text">Resume</span>
          </h1>
          <p className="text-xl text-portfolio-text-secondary max-w-2xl mx-auto mb-8">
            Download or view my professional resume showcasing my experience in data science, 
            machine learning, and software development.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button onClick={handleDownload} className="btn-primary group">
              <Download className="mr-2 h-5 w-5 group-hover:animate-bounce" />
              Download Resume
            </Button>
            <Button onClick={handleOpenNewTab} className="btn-secondary group">
              <ExternalLink className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
              Open in New Tab
            </Button>
          </div>

          <div className="flex items-center justify-center space-x-4 text-sm text-portfolio-text-secondary">
            <div className="flex items-center">
              <Calendar className="mr-2 h-4 w-4" />
              Last Updated: December 2024
            </div>
            <div className="flex items-center">
              <MapPin className="mr-2 h-4 w-4" />
              Chennai, India
            </div>
          </div>
        </div>

        {/* Resume Preview */}
        <div className="animate-fadeInUp stagger-2">
          <div className="glass-effect rounded-2xl p-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-2xl overflow-hidden">
              {/* Resume Header */}
              <div className="bg-gradient-to-r from-portfolio-primary to-portfolio-accent text-white p-8">
                <div className="text-center">
                  <h2 className="text-3xl font-poppins font-bold mb-2">Simpy Rani</h2>
                  <p className="text-xl mb-4">Data Scientist | Machine Learning Engineer | Full-Stack Developer</p>
                  <div className="flex flex-wrap justify-center gap-4 text-sm">
                    <span>📧 simpyrani3@gmail.com</span>
                    <span>📞 +91 9304328065</span>
                    <span>🔗 linkedin.com/in/simpy-rani-084b21</span>
                    <span>💼 github.com/simpyrani</span>
                  </div>
                </div>
              </div>

              {/* Resume Content */}
              <div className="p-8 text-gray-800 space-y-8">
                {/* Objective */}
                <section>
                  <h3 className="text-2xl font-bold text-portfolio-primary mb-4 border-b-2 border-portfolio-accent pb-2">
                    Objective
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    Motivated and results-driven individual seeking to leverage a strong foundation in data science, 
                    machine learning, and software development to drive impactful solutions. Eager to contribute 
                    analytical expertise and technical skills to a dynamic team, solving real-world challenges with 
                    innovative, data-driven approaches. Committed to continuous learning, adaptability, and fostering 
                    collaboration to achieve business goals and technological advancements.
                  </p>
                </section>

                {/* Education */}
                <section>
                  <h3 className="text-2xl font-bold text-portfolio-primary mb-4 border-b-2 border-portfolio-accent pb-2">
                    Education
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-lg font-semibold">B.Tech in Electronics and Computer Engineering (ECM)</h4>
                        <p className="text-portfolio-accent font-medium">VIT Chennai</p>
                        <p className="text-sm text-gray-600">Specialization in AI/ML, Data Science, and Software Development</p>
                      </div>
                      <span className="text-sm text-gray-600">2022 - 2026</span>
                    </div>
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-lg font-semibold">CBSE - Class XII (Science)</h4>
                        <p className="text-portfolio-accent font-medium">Sun Shine Residential Public School</p>
                        <p className="text-sm text-gray-600">Science Stream with Mathematics and Computer Science</p>
                      </div>
                      <span className="text-sm text-gray-600">2020 - 2022</span>
                    </div>
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-lg font-semibold">ICSE - Class X (Science)</h4>
                        <p className="text-portfolio-accent font-medium">St. Joseph's Convent High School, Patna</p>
                        <p className="text-sm text-gray-600">Foundation in Computer Science and Mathematics</p>
                      </div>
                      <span className="text-sm text-gray-600">2009 - 2020</span>
                    </div>
                  </div>
                </section>

                {/* Experience */}
                <section>
                  <h3 className="text-2xl font-bold text-portfolio-primary mb-4 border-b-2 border-portfolio-accent pb-2">
                    Experience
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="text-lg font-semibold">Web Development Intern</h4>
                        <span className="text-sm text-gray-600">Aug 2024 - Sep 2024</span>
                      </div>
                      <p className="text-portfolio-accent font-medium">Apex Byte (AICTE) - Chennai</p>
                      <p className="text-sm text-gray-700">Project: BlueBrain Solutions - Developed comprehensive web solutions using modern frameworks</p>
                    </div>
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="text-lg font-semibold">Management Team Member</h4>
                        <span className="text-sm text-gray-600">Mar 2023 - Present</span>
                      </div>
                      <p className="text-portfolio-accent font-medium">VITC-HINDI LITERARY ASSOCIATION - Chennai</p>
                      <p className="text-sm text-gray-700">Spearheaded event registrations for participants and managed recruitment processes</p>
                    </div>
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="text-lg font-semibold">Marketing Team Member</h4>
                        <span className="text-sm text-gray-600">Jun 2023 - Present</span>
                      </div>
                      <p className="text-portfolio-accent font-medium">VITC-Cloud Ops Club - Chennai</p>
                      <p className="text-sm text-gray-700">Led Event Marketing initiatives for Technovit and cloud computing workshops</p>
                    </div>
                  </div>
                </section>

                {/* Technical Skills */}
                <section>
                  <h3 className="text-2xl font-bold text-portfolio-primary mb-4 border-b-2 border-portfolio-accent pb-2">
                    Technical Skills
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold text-portfolio-accent mb-2">Programming Languages</h4>
                      <p className="text-sm text-gray-700">Python, JavaScript, Java, C++, C, HTML, CSS, SQL (MySQL), NoSQL (MongoDB)</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-portfolio-accent mb-2">Data Science Tools</h4>
                      <p className="text-sm text-gray-700">TensorFlow, PyTorch, Scikit-learn, OpenCV, NumPy, Pandas</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-portfolio-accent mb-2">Web Development</h4>
                      <p className="text-sm text-gray-700">React.js, Node.js, Express.js, MongoDB, Bootstrap</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-portfolio-accent mb-2">Cloud & Tools</h4>
                      <p className="text-sm text-gray-700">AWS, Microsoft Azure AI Services, Git, GitHub, Visual Studio, PyCharm</p>
                    </div>
                  </div>
                </section>

                {/* Key Projects */}
                <section>
                  <h3 className="text-2xl font-bold text-portfolio-primary mb-4 border-b-2 border-portfolio-accent pb-2">
                    Key Projects
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-lg font-semibold">End to End Face Authentication System</h4>
                      <p className="text-sm text-gray-600 mb-2">Next.js, AWS S3, DeepFace, FastAPI</p>
                      <p className="text-sm text-gray-700">Built a secure face authentication system using modern frameworks with AWS S3 for image storage and DeepFace for real-time verification.</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold">Automated Attendance Monitoring System</h4>
                      <p className="text-sm text-gray-600 mb-2">Python, OpenCV, FaceNet, SVM, NumPy, Pandas</p>
                      <p className="text-sm text-gray-700">Built a deep learning-based facial recognition system using FaceNet and SVM to automate classroom attendance with 91% accuracy.</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold">Secure Loan Prediction System</h4>
                      <p className="text-sm text-gray-600 mb-2">Python, Microsoft SEAL, Homomorphic Encryption (BFV)</p>
                      <p className="text-sm text-gray-700">Developed a secure loan prediction system using Homomorphic Encryption and TenSEAL to compute on encrypted data ensuring data privacy.</p>
                    </div>
                  </div>
                </section>

                {/* Achievements */}
                <section>
                  <h3 className="text-2xl font-bold text-portfolio-primary mb-4 border-b-2 border-portfolio-accent pb-2">
                    Achievements
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <h4 className="text-lg font-semibold">Smart India Hackathon 2026</h4>
                      <p className="text-sm text-portfolio-accent">Team Leader - CERTI-FI Project</p>
                      <p className="text-sm text-gray-700">Led team development of blockchain-based certification system with Frontend, Backend, and Blockchain integration.</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold">Dark Pattern Buster Hackathon</h4>
                      <p className="text-sm text-portfolio-accent">Qualifier - Trust Shield</p>
                      <p className="text-sm text-gray-700">Developed Trust Shield to unveil hidden fees and ensure transparent marketplace transactions.</p>
                    </div>
                  </div>
                </section>

                {/* Certifications */}
                <section>
                  <h3 className="text-2xl font-bold text-portfolio-primary mb-4 border-b-2 border-portfolio-accent pb-2">
                    Certifications
                  </h3>
                  <div>
                    <h4 className="text-lg font-semibold">Microsoft Azure AI-900</h4>
                    <p className="text-sm text-gray-600">Azure AI Fundamentals</p>
                    <p className="text-sm text-gray-700">Validated expertise in artificial intelligence concepts, including machine learning, cognitive services, and Azure AI tools.</p>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-12 text-center animate-fadeInUp stagger-3">
          <div className="glass-effect rounded-xl p-6 max-w-2xl mx-auto">
            <h3 className="text-xl font-poppins font-semibold mb-4 gradient-text">
              Want to Know More?
            </h3>
            <p className="text-portfolio-text-secondary mb-6">
              Feel free to reach out for detailed discussions about my experience, projects, or potential collaboration opportunities in data science and machine learning.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="btn-primary">
                Contact Me
              </a>
              <a href="/projects" className="btn-secondary">
                View Projects
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resume;
