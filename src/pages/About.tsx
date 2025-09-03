
import { GraduationCap, Trophy, Code, Brain, Database, Cloud, Users, Briefcase } from 'lucide-react';

const About = () => {
  const education = [
    {
      institution: "VIT Chennai",
      degree: "B.Tech in Electronics and Computer Engineering (ECM)",
      period: "2022 - 2026",
      description: "Specializing in AI/ML, Data Science, and Software Development",
    },
    {
      institution: "Sun Shine Residential Public School",
      degree: "CBSE - Class XII (Science)",
      period: "2020 - 2022",
      description: "Science Stream with focus on Mathematics and Computer Science",
    },
    {
      institution: "St. Joseph's Convent High School, Patna",
      degree: "ICSE - Class X (Science)",
      period: "2009 - 2020",
      description: "Foundation in Computer Science and Mathematics",
    },
  ];

  const achievements = [
    {
      title: "Smart India Hackathon 2026",
      role: "Team Leader - CERTI-FI",
      description: "Led team development of blockchain-based certification system with Frontend, Backend, and Blockchain integration",
      icon: Trophy,
    },
    {
      title: "Dark Pattern Buster Hackathon",
      role: "Qualifier - Trust Shield",
      description: "Developed Trust Shield to unveil hidden fees and ensure transparent marketplace transactions",
      icon: Code,
    },
  ];

  const experience = [
    {
      title: "Web Development Intern",
      company: "Apex Byte (AICTE)",
      period: "Aug 2024 - Sep 2024",
      location: "Chennai",
      description: "Project: BlueBrain Solutions - Developed comprehensive web solutions using modern frameworks",
      icon: Briefcase,
    },
    {
      title: "Management Team Member",
      company: "VITC-HINDI LITERARY ASSOCIATION",
      period: "Mar 2023 - Present",
      location: "Chennai",
      description: "Spearheaded event registrations for participants and managed recruitment processes",
      icon: Users,
    },
    {
      title: "Marketing Team Member",
      company: "VITC-Cloud Ops Club",
      period: "Jun 2023 - Present",
      location: "Chennai",
      description: "Led Event Marketing initiatives for Technovit and cloud computing workshops",
      icon: Users,
    },
  ];

  const skills = [
    {
      category: "Programming Languages",
      items: ["Python", "JavaScript", "Java", "C++", "C", "HTML", "CSS", "SQL"],
      icon: Code,
    },
    {
      category: "Data Science & AI/ML",
      items: ["TensorFlow", "PyTorch", "Scikit-learn", "OpenCV", "NumPy", "Pandas"],
      icon: Brain,
    },
    {
      category: "Web Development",
      items: ["React.js", "Node.js", "Express.js", "MongoDB", "Bootstrap"],
      icon: Database,
    },
    {
      category: "Cloud & Tools",
      items: ["AWS", "Microsoft Azure", "Git", "GitHub", "Visual Studio", "PyCharm"],
      icon: Cloud,
    },
  ];

  return (
    <div className="pt-16 section-padding">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16 animate-fadeInUp">
          <h1 className="text-4xl md:text-5xl font-poppins font-bold mb-6">
            About <span className="gradient-text">Me</span>
          </h1>
          <p className="text-xl text-portfolio-text-secondary max-w-3xl mx-auto leading-relaxed">
            Motivated and results-driven individual seeking to leverage a strong foundation in data science,
            machine learning, and software development to drive impactful solutions. Eager to contribute
            analytical expertise and technical skills to dynamic teams, solving real-world challenges with
            innovative, data-driven approaches.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* About Text */}
          <div className="animate-fadeInUp stagger-2">
            <h2 className="text-2xl font-poppins font-semibold mb-6 gradient-text">My Story</h2>
            <div className="space-y-4 text-portfolio-text-secondary leading-relaxed">
              <p>
                Currently pursuing my B.Tech in Electronics and Computer Engineering at VIT Chennai,
                I've developed a comprehensive skill set spanning data science, machine learning, and
                full-stack development. My academic journey has been enriched by hands-on experience
                through internships and leadership roles.
              </p>
              <p>
                My passion for artificial intelligence and machine learning has led me to work on
                cutting-edge projects involving face recognition, homomorphic encryption, and automated
                systems. I believe in the power of technology to solve real-world problems and am
                committed to continuous learning and innovation.
              </p>
              <p>
                Beyond technical skills, I've actively contributed to my college community through
                leadership roles in various clubs and associations, developing strong collaboration
                and project management abilities.
              </p>
            </div>
          </div>

          {/* Profile Image & Quick Stats */}
          <div className="animate-fadeInUp stagger-3">
            <div className="glass-effect rounded-2xl p-8 text-center">
              <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-portfolio-accent to-blue-600 p-1">
                <div className="w-full h-full rounded-full bg-portfolio-dark overflow-hidden">
                  <img
                    src="/profile.png"
                    alt="Profile"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
              </div>
              <h3 className="text-xl font-poppins font-semibold mb-2">Simpy Rani</h3>
              <p className="text-portfolio-text-secondary mb-6">Data Scientist & ML Engineer</p>

              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="glass-effect rounded-lg p-4">
                  <div className="text-2xl font-bold text-portfolio-accent">10+</div>
                  <div className="text-sm text-portfolio-text-secondary">Projects</div>
                </div>
                <div className="glass-effect rounded-lg p-4">
                  <div className="text-2xl font-bold text-portfolio-accent">3+</div>
                  <div className="text-sm text-portfolio-text-secondary">Years Learning</div>
                </div>
                <div className="glass-effect rounded-lg p-4">
                  <div className="text-2xl font-bold text-portfolio-accent">15+</div>
                  <div className="text-sm text-portfolio-text-secondary">Technologies</div>
                </div>
                <div className="glass-effect rounded-lg p-4">
                  <div className="text-2xl font-bold text-portfolio-accent">5+</div>
                  <div className="text-sm text-portfolio-text-secondary">Leadership Roles</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Education Timeline */}
        <div className="mb-16">
          <h2 className="text-3xl font-poppins font-semibold text-center mb-12 gradient-text animate-fadeInUp">
            Education
          </h2>
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-portfolio-accent to-blue-600"></div>

            {education.map((edu, index) => (
              <div key={index} className={`relative flex items-center mb-12 animate-fadeInUp stagger-${index + 1}`}>
                <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-8 h-8 bg-portfolio-accent rounded-full flex items-center justify-center">
                  <GraduationCap size={16} className="text-portfolio-dark" />
                </div>

                <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12 md:ml-auto'}`}>
                  <div className="glass-effect rounded-xl p-6 hover-glow">
                    <h3 className="text-xl font-poppins font-semibold text-portfolio-text mb-2">
                      {edu.institution}
                    </h3>
                    <h4 className="text-portfolio-accent font-medium mb-2">{edu.degree}</h4>
                    <p className="text-portfolio-text-secondary text-sm mb-3">{edu.period}</p>
                    <p className="text-portfolio-text-secondary text-sm">{edu.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div className="mb-16">
          <h2 className="text-3xl font-poppins font-semibold text-center mb-12 gradient-text animate-fadeInUp">
            Experience
          </h2>
          <div className="grid md:grid-cols-1 gap-8">
            {experience.map((exp, index) => (
              <div key={index} className={`glass-effect rounded-xl p-6 hover-glow animate-fadeInUp stagger-${index + 1}`}>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-portfolio-accent/20 rounded-lg flex items-center justify-center">
                    <exp.icon className="text-portfolio-accent" size={24} />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                      <h3 className="text-xl font-poppins font-semibold text-portfolio-text">
                        {exp.title}
                      </h3>
                      <span className="text-sm text-portfolio-text-secondary">{exp.period}</span>
                    </div>
                    <p className="text-portfolio-accent font-medium mb-1">{exp.company}</p>
                    <p className="text-sm text-portfolio-text-secondary mb-3">{exp.location}</p>
                    <p className="text-portfolio-text-secondary">{exp.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="mb-16">
          <h2 className="text-3xl font-poppins font-semibold text-center mb-12 gradient-text animate-fadeInUp">
            Achievements
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className={`glass-effect rounded-xl p-6 hover-glow animate-fadeInUp stagger-${index + 1}`}>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-portfolio-accent/20 rounded-lg flex items-center justify-center">
                    <achievement.icon className="text-portfolio-accent" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-poppins font-semibold text-portfolio-text mb-2">
                      {achievement.title}
                    </h3>
                    <p className="text-portfolio-accent font-medium mb-3">{achievement.role}</p>
                    <p className="text-portfolio-text-secondary">{achievement.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div>
          <h2 className="text-3xl font-poppins font-semibold text-center mb-12 gradient-text animate-fadeInUp">
            Technical Skills
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skillGroup, index) => (
              <div key={index} className={`glass-effect rounded-xl p-6 hover-glow animate-fadeInUp stagger-${index + 1}`}>
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-portfolio-accent/20 rounded-lg flex items-center justify-center">
                    <skillGroup.icon className="text-portfolio-accent" size={20} />
                  </div>
                  <h3 className="text-xl font-poppins font-semibold text-portfolio-text">
                    {skillGroup.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="skill-badge text-xs"
                      style={{ animationDelay: `${0.1 * skillIndex}s` }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
