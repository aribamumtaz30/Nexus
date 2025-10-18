import React, { useEffect, useRef, useState } from 'react';
import { Monitor, Palette, Smartphone, Zap, Database, Shield, Gamepad2, Briefcase } from 'lucide-react';

const Services = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const services = [
    {
      icon: <Monitor className="w-10 h-10" />,
      title: "Web Development",
      tagline: "Building responsive and high-performance websites with modern stacks.",
      description: "Custom websites and web applications built with cutting-edge technologies for optimal performance, user experience, and clean architecture that scales with your business.",
      technologies: ["HTML", "CSS", "JavaScript", "React", "Vue", "Node.js", "Express", "MySQL", "MongoDB", "REST APIs"],
      portfolioLink: "https://github.com"
    },
    {
      icon: <Smartphone className="w-10 h-10" />,
      title: "Mobile App Development",
      tagline: "Native & cross-platform apps for iOS & Android.",
      description: "High-performance mobile applications optimized for usability and performance, delivering seamless experiences across all devices with modern development frameworks.",
      technologies: ["React Native", "Flutter", "Swift", "Kotlin", "RESTful APIs", "Firebase", "Backend Services"],
      portfolioLink: "https://github.com"
    },
    {
      icon: <Gamepad2 className="w-10 h-10" />,
      title: "Game Development",
      tagline: "Interactive gaming experiences for mobile and web platforms.",
      description: "Engaging game experiences with smooth graphics, responsive controls, and immersive gameplay mechanics designed to captivate and entertain your audience.",
      technologies: ["Unity", "Godot", "C#", "GDScript", "JavaScript", "Asset Pipelines", "Game Physics"],
      portfolioLink: "https://github.com"
    },
    {
      icon: <Zap className="w-10 h-10" />,
      title: "AI/ML Automation",
      tagline: "Machine learning models and AI-powered automation solutions.",
      description: "Intelligent automation systems and machine learning models that solve complex business problems, streamline workflows, and provide data-driven insights for better decision making.",
      technologies: ["Python", "TensorFlow", "PyTorch", "scikit-learn", "APIs", "Data Processing", "Neural Networks"],
      portfolioLink: "https://github.com"
    },
    {
      icon: <Database className="w-10 h-10" />,
      title: "Cloud & DevOps",
      tagline: "Scalable cloud infrastructure and deployment solutions.",
      description: "Robust cloud infrastructure, CI/CD pipelines, deployment automation, and maintenance services that ensure your applications run smoothly and scale efficiently.",
      technologies: ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "CI/CD", "GitHub Actions", "Jenkins", "Monitoring"],
      portfolioLink: "https://github.com"
    },
    {
      icon: <Briefcase className="w-10 h-10" />,
      title: "Brand Marketing",
      tagline: "Compelling brand strategies and digital campaigns.",
      description: "Comprehensive brand strategies, digital marketing campaigns, social media presence, and visual identity design that builds strong connections with your target audience.",
      technologies: ["Adobe Suite", "Figma", "Social Media Tools", "SEO", "Content Strategy", "Analytics"],
      portfolioLink: "https://github.com"
    },
    {
      icon: <Palette className="w-10 h-10" />,
      title: "UI/UX Design & Custom Portfolios",
      tagline: "User-centered design and personalized portfolio solutions.",
      description: "Beautiful, intuitive designs through comprehensive user research, wireframing, prototyping, and custom portfolio creation that showcases your unique brand and engages users effectively.",
      technologies: ["Figma", "Adobe XD", "Sketch", "Adobe Illustrator", "Usability Testing", "Design Systems", "Prototyping"],
      portfolioLink: "https://github.com"
    },
    {
      icon: <Shield className="w-10 h-10" />,
      title: "Cybersecurity",
      tagline: "Comprehensive security solutions and vulnerability assessments.",
      description: "Advanced security solutions to protect your digital assets, ensure compliance with industry standards, and maintain the integrity of your systems against evolving threats.",
      technologies: ["Penetration Testing", "Network Security", "Web Security", "Encryption", "Security Audits", "Compliance"],
      portfolioLink: "https://github.com"
    }
  ];

  return (
    <section ref={sectionRef} id="services" className="py-16 sm:py-20 lg:py-32 bg-gray-800 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/3 w-64 h-64 bg-gradient-to-br from-orange-500/10 to-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/3 w-64 h-64 bg-gradient-to-br from-blue-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Our <span className="bg-gradient-to-r from-orange-400 to-purple-600 bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
            We offer comprehensive digital solutions tailored to your business needs, 
            from concept to deployment and beyond.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 sm:p-8 hover:border-orange-500/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-orange-500/10 cursor-pointer ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${0.1 + index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="text-orange-500 mb-6 group-hover:text-purple-500 transition-colors duration-300 transform group-hover:scale-110">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-orange-500 transition-colors duration-300">{service.title}</h3>

              {/* Tagline */}
              <p className="text-orange-400 text-sm font-medium mb-4">{service.tagline}</p>

              {/* Description */}
              <p className="text-gray-300 mb-6 leading-relaxed text-sm">{service.description}</p>

              {/* Technologies */}
              <div className="mb-6">
                <h4 className="text-white font-semibold text-sm mb-3">Technologies:</h4>
                <div className="flex flex-wrap gap-2">
                  {service.technologies.slice(0, 4).map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-2 py-1 bg-gray-700/50 text-gray-300 text-xs rounded-full border border-gray-600 group-hover:border-orange-500/50 transition-colors duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {service.technologies.length > 4 && (
                    <span className="px-2 py-1 bg-gray-700/50 text-gray-400 text-xs rounded-full border border-gray-600">
                      +{service.technologies.length - 4} more
                    </span>
                  )}
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => window.open(service.portfolioLink, '_blank')}
                  className="flex-1 bg-gray-800/50 text-gray-300 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-700/50 hover:text-white transition-all duration-300 border border-gray-600 hover:border-orange-500/50"
                >
                  Learn More
                </button>
                <button
                  onClick={scrollToContact}
                  className="flex-1 bg-gradient-to-r from-orange-500 to-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-orange-500/25"
                >
                  Get Started
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className={`text-center mt-16 transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-gradient-to-r from-gray-900/50 to-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 sm:p-8 max-w-4xl mx-auto hover:border-orange-500/50 transition-all duration-300">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">Ready to Get Started?</h3>
            <p className="text-gray-300 mb-6">
              Let's discuss how we can help transform your business with our innovative solutions.
            </p>
            <button 
              onClick={scrollToContact}
              className="bg-gradient-to-r from-orange-500 to-purple-600 text-white px-6 sm:px-8 py-3 rounded-full font-semibold hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-orange-500/25"
            >
              Start Your Project
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;