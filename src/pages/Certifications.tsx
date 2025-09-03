
import { Award, ExternalLink, Calendar, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Certifications = () => {
  const certifications = [
    {
      name: "Microsoft Azure AI-900",
      fullName: "Azure AI Fundamentals",
      issuer: "Microsoft",
      date: "November 2024",
      description: "Comprehensive certification covering Azure AI services, machine learning fundamentals, and cognitive services implementation.",
      skills: [
        "Azure AI Services",
        "Machine Learning Fundamentals",
        "Cognitive Services",
        "Computer Vision",
        "Natural Language Processing",
        "Conversational AI"
      ],
      verificationUrl: "https://www.credly.com/badges/azure-ai-900",
      badgeImage: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=400&fit=crop&crop=center",
      color: "from-blue-500 to-blue-700",
      status: "Verified"
    }
  ];

  const upcomingCertifications = [
    {
      name: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      expectedDate: "Q1 2025",
      description: "Foundation-level certification covering AWS cloud concepts, services, and basic architecture.",
      color: "from-orange-500 to-orange-700"
    },
    {
      name: "Google Cloud Professional ML Engineer",
      issuer: "Google Cloud",
      expectedDate: "Q2 2025",
      description: "Professional-level certification for designing and implementing ML solutions on Google Cloud Platform.",
      color: "from-green-500 to-green-700"
    },
    {
      name: "TensorFlow Developer Certificate",
      issuer: "TensorFlow",
      expectedDate: "Q1 2025",
      description: "Practical certification demonstrating proficiency in building and training neural networks using TensorFlow.",
      color: "from-purple-500 to-purple-700"
    }
  ];

  return (
    <div className="pt-16 section-padding">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16 animate-fadeInUp">
          <h1 className="text-4xl md:text-5xl font-poppins font-bold mb-6">
            My <span className="gradient-text">Certifications</span>
          </h1>
          <p className="text-xl text-portfolio-text-secondary max-w-3xl mx-auto leading-relaxed">
            Professional certifications that validate my expertise in AI, cloud computing, and modern technologies. 
            Each certification represents a commitment to continuous learning and staying current with industry standards.
          </p>
        </div>

        {/* Current Certifications */}
        <div className="mb-16">
          <h2 className="text-3xl font-poppins font-semibold mb-8 gradient-text text-center animate-fadeInUp">
            Current Certifications
          </h2>
          
          <div className="grid gap-8">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className={`glass-effect rounded-2xl overflow-hidden hover-glow animate-fadeInUp stagger-${index + 1}`}
              >
                <div className="grid lg:grid-cols-3 gap-0">
                  {/* Badge Section */}
                  <div className="relative overflow-hidden bg-gradient-to-br from-portfolio-primary to-portfolio-accent p-8 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                        <Award className="text-white" size={48} />
                      </div>
                      <div className="flex items-center justify-center space-x-2 text-white">
                        <CheckCircle size={20} />
                        <span className="font-medium">{cert.status}</span>
                      </div>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="lg:col-span-2 p-8">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-poppins font-bold text-portfolio-text mb-2">
                          {cert.name}
                        </h3>
                        <p className="text-lg text-portfolio-accent font-medium mb-1">
                          {cert.fullName}
                        </p>
                        <p className="text-portfolio-text-secondary">
                          Issued by {cert.issuer}
                        </p>
                      </div>
                      <div className="flex items-center text-sm text-portfolio-text-secondary">
                        <Calendar className="mr-2 h-4 w-4" />
                        {cert.date}
                      </div>
                    </div>

                    <p className="text-portfolio-text-secondary mb-6 leading-relaxed">
                      {cert.description}
                    </p>

                    {/* Skills Covered */}
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-portfolio-accent mb-3 uppercase tracking-wide">
                        Skills Covered
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {cert.skills.map((skill, skillIndex) => (
                          <span
                            key={skillIndex}
                            className="px-3 py-1 bg-portfolio-accent/10 text-portfolio-accent text-sm rounded-full border border-portfolio-accent/20"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Verification Button */}
                    <Button
                      onClick={() => window.open(cert.verificationUrl, '_blank')}
                      className="btn-primary group"
                    >
                      <ExternalLink className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
                      Verify Certificate
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Certifications */}
        <div className="mb-16">
          <h2 className="text-3xl font-poppins font-semibold mb-8 gradient-text text-center animate-fadeInUp">
            Upcoming Certifications
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingCertifications.map((cert, index) => (
              <div
                key={index}
                className={`glass-effect rounded-xl p-6 hover-glow animate-fadeInUp stagger-${index + 1} group relative overflow-hidden`}
              >
                <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${cert.color} opacity-20 rounded-full transform translate-x-8 -translate-y-8`} />
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 bg-gradient-to-br ${cert.color} rounded-lg flex items-center justify-center`}>
                      <Award className="text-white" size={24} />
                    </div>
                    <span className="text-xs text-portfolio-text-secondary bg-portfolio-accent/10 px-2 py-1 rounded-full">
                      Planned
                    </span>
                  </div>

                  <h3 className="text-lg font-poppins font-semibold text-portfolio-text mb-2">
                    {cert.name}
                  </h3>
                  
                  <p className="text-portfolio-accent font-medium text-sm mb-2">
                    {cert.issuer}
                  </p>
                  
                  <div className="flex items-center text-xs text-portfolio-text-secondary mb-4">
                    <Calendar className="mr-1 h-3 w-3" />
                    Expected: {cert.expectedDate}
                  </div>

                  <p className="text-portfolio-text-secondary text-sm leading-relaxed">
                    {cert.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certification Benefits */}
        <div className="animate-fadeInUp">
          <div className="glass-effect rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-poppins font-semibold mb-6 gradient-text">
              Why Certifications Matter
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div className="space-y-3">
                <div className="w-16 h-16 bg-portfolio-accent/20 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="text-portfolio-accent" size={32} />
                </div>
                <h3 className="text-lg font-semibold text-portfolio-text">Validated Skills</h3>
                <p className="text-portfolio-text-secondary text-sm">
                  Industry-recognized validation of technical competencies and expertise
                </p>
              </div>
              
              <div className="space-y-3">
                <div className="w-16 h-16 bg-portfolio-accent/20 rounded-full flex items-center justify-center mx-auto">
                  <Award className="text-portfolio-accent" size={32} />
                </div>
                <h3 className="text-lg font-semibold text-portfolio-text">Professional Growth</h3>
                <p className="text-portfolio-text-secondary text-sm">
                  Continuous learning and staying current with evolving technologies
                </p>
              </div>
              
              <div className="space-y-3">
                <div className="w-16 h-16 bg-portfolio-accent/20 rounded-full flex items-center justify-center mx-auto">
                  <ExternalLink className="text-portfolio-accent" size={32} />
                </div>
                <h3 className="text-lg font-semibold text-portfolio-text">Career Opportunities</h3>
                <p className="text-portfolio-text-secondary text-sm">
                  Enhanced credibility and competitive advantage in the job market
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/projects" className="btn-primary">
                View My Projects
              </a>
              <a href="/contact" className="btn-secondary">
                Discuss Opportunities
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Certifications;
