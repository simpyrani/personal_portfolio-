
import { useState } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Send, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Message Sent Successfully!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "simpyrani3@gmail.com",
      href: "mailto:simpyrani3@gmail.com",
      color: "from-red-500 to-red-600"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 9304328065",
      href: "tel:+919304328065",
      color: "from-green-500 to-green-600"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Chennai, India",
      href: "https://maps.google.com/?q=Chennai,India",
      color: "from-blue-500 to-blue-600"
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com/simpyrani",
      color: "from-gray-700 to-gray-900"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://linkedin.com/in/simpyrani",
      color: "from-blue-600 to-blue-800"
    }
  ];

  return (
    <div className="pt-16 section-padding">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16 animate-fadeInUp">
          <h1 className="text-4xl md:text-5xl font-poppins font-bold mb-6">
            Get In <span className="gradient-text">Touch</span>
          </h1>
          <p className="text-xl text-portfolio-text-secondary max-w-3xl mx-auto leading-relaxed">
            I'm always interested in new opportunities, creative projects, and meaningful conversations. 
            Whether you're looking to collaborate, have a question, or just want to say hello, I'd love to hear from you!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8 animate-fadeInUp stagger-2">
            <div>
              <h2 className="text-2xl font-poppins font-semibold mb-8 gradient-text">
                Contact Information
              </h2>
              
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <a
                    key={index}
                    href={info.href}
                    target={info.label === 'Location' ? '_blank' : undefined}
                    rel={info.label === 'Location' ? 'noopener noreferrer' : undefined}
                    className="glass-effect rounded-xl p-6 hover-glow group cursor-pointer block transition-all duration-300"
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 bg-gradient-to-br ${info.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <info.icon className="text-white" size={24} />
                      </div>
                      <div>
                        <h3 className="text-portfolio-text font-medium">{info.label}</h3>
                        <p className="text-portfolio-text-secondary">{info.value}</p>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-xl font-poppins font-semibold mb-6 gradient-text">
                Connect With Me
              </h3>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-12 h-12 bg-gradient-to-br ${social.color} rounded-lg flex items-center justify-center hover:scale-110 transition-all duration-300 hover:shadow-lg hover:shadow-portfolio-accent/25`}
                  >
                    <social.icon className="text-white" size={20} />
                  </a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="glass-effect rounded-xl p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                <h3 className="text-portfolio-text font-medium">Available for Opportunities</h3>
              </div>
              <p className="text-portfolio-text-secondary text-sm leading-relaxed">
                I'm currently open to internships, freelance projects, and full-time opportunities in AI/ML, 
                software development, and data science. Let's discuss how we can work together!
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="animate-fadeInUp stagger-3">
            <div className="glass-effect rounded-2xl p-8">
              <h2 className="text-2xl font-poppins font-semibold mb-8 gradient-text">
                Send Me a Message
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-portfolio-text mb-2">
                      Name *
                    </label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="glass-effect border-portfolio-accent/30 focus:border-portfolio-accent bg-transparent text-portfolio-text placeholder:text-portfolio-text-secondary"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-portfolio-text mb-2">
                      Email *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="glass-effect border-portfolio-accent/30 focus:border-portfolio-accent bg-transparent text-portfolio-text placeholder:text-portfolio-text-secondary"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-portfolio-text mb-2">
                    Subject *
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="glass-effect border-portfolio-accent/30 focus:border-portfolio-accent bg-transparent text-portfolio-text placeholder:text-portfolio-text-secondary"
                    placeholder="What's this about?"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-portfolio-text mb-2">
                    Message *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="glass-effect border-portfolio-accent/30 focus:border-portfolio-accent bg-transparent text-portfolio-text placeholder:text-portfolio-text-secondary resize-none"
                    placeholder="Tell me about your project, idea, or just say hello..."
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full group"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>

              <div className="mt-6 p-4 glass-effect rounded-lg">
                <div className="flex items-center space-x-2 text-sm text-portfolio-text-secondary">
                  <CheckCircle size={16} className="text-green-500" />
                  <span>I typically respond within 24 hours</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16 animate-fadeInUp">
          <div className="glass-effect rounded-2xl p-8">
            <h2 className="text-2xl font-poppins font-semibold text-center mb-8 gradient-text">
              Frequently Asked Questions
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-portfolio-text mb-3">
                  What type of projects are you interested in?
                </h3>
                <p className="text-portfolio-text-secondary text-sm leading-relaxed">
                  I'm particularly interested in AI/ML projects, full-stack web applications, data science initiatives, 
                  and innovative tech solutions that solve real-world problems.
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-portfolio-text mb-3">
                  Are you available for internships?
                </h3>
                <p className="text-portfolio-text-secondary text-sm leading-relaxed">
                  Absolutely! I'm actively seeking internship opportunities in AI/ML, software development, 
                  and data science. I'm particularly interested in roles that offer learning and growth opportunities.
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-portfolio-text mb-3">
                  Do you work on freelance projects?
                </h3>
                <p className="text-portfolio-text-secondary text-sm leading-relaxed">
                  Yes, I take on select freelance projects, especially those involving AI implementation, 
                  web development, or automation solutions. Let's discuss your requirements!
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-portfolio-text mb-3">
                  What's your preferred collaboration style?
                </h3>
                <p className="text-portfolio-text-secondary text-sm leading-relaxed">
                  I believe in clear communication, agile methodologies, and collaborative problem-solving. 
                  I'm comfortable with remote work and various project management tools.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
