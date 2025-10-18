import React, { useState, useEffect, useRef } from 'react';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('All');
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

  const filters = ['All', 'Web Development', 'UI/UX Design', 'Mobile Apps', 'Game Development', 'AI/ML'];

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      category: "Web Development",
      description: "Modern e-commerce solution with advanced features, payment integration, inventory management, and seamless user experience designed for scalability and performance.",
      image: "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800",
      tags: ["React", "Node.js", "MongoDB", "Stripe", "AWS"],
      demoLink: "https://example.com",
      githubLink: "https://github.com"
    },
    {
      id: 2,
      title: "Healthcare Management App",
      category: "UI/UX Design",
      description: "Clean and intuitive interface design for a comprehensive healthcare management application with patient records, appointment scheduling, and telemedicine features.",
      image: "https://images.pexels.com/photos/48604/pexels-photo-48604.jpeg?auto=compress&cs=tinysrgb&w=800",
      tags: ["Figma", "Prototyping", "User Research", "Design System", "Mobile First"],
      demoLink: "https://example.com",
      githubLink: "https://github.com"
    },
    {
      id: 3,
      title: "FinTech Mobile Banking",
      category: "Mobile Apps",
      description: "Secure and user-friendly mobile banking application with advanced security features, real-time transactions, budget tracking, and biometric authentication.",
      image: "https://images.pexels.com/photos/590016/pexels-photo-590016.jpg?auto=compress&cs=tinysrgb&w=800",
      tags: ["React Native", "Security", "Banking API", "Biometrics", "Redux"],
      demoLink: "https://example.com",
      githubLink: "https://github.com"
    },
    {
      id: 4,
      title: "AI-Powered Analytics Dashboard",
      category: "AI/ML",
      description: "Intelligent analytics platform with machine learning algorithms for predictive analysis, data visualization, and automated reporting for business intelligence.",
      image: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800",
      tags: ["Python", "TensorFlow", "React", "D3.js", "Machine Learning"],
      demoLink: "https://example.com",
      githubLink: "https://github.com"
    },
    {
      id: 5,
      title: "Adventure Quest Game",
      category: "Game Development",
      description: "Immersive 2D adventure game with engaging storyline, smooth animations, character progression, and multiplayer capabilities built with modern game engines.",
      image: "https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=800",
      tags: ["Unity", "C#", "Multiplayer", "2D Graphics", "Game Physics"],
      demoLink: "https://example.com",
      githubLink: "https://github.com"
    },
    {
      id: 6,
      title: "SaaS Management Platform",
      category: "Web Development",
      description: "Comprehensive SaaS platform with user management, subscription handling, real-time analytics, API integrations, and scalable architecture for enterprise clients.",
      image: "https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800",
      tags: ["Vue.js", "Node.js", "PostgreSQL", "Docker", "Microservices"],
      demoLink: "https://example.com",
      githubLink: "https://github.com"
    },
    {
      id: 7,
      title: "Brand Identity System",
      category: "UI/UX Design",
      description: "Complete brand identity and design system for a tech startup including logo design, color palette, typography, marketing materials, and brand guidelines.",
      image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800",
      tags: ["Branding", "Logo Design", "Guidelines", "Marketing", "Adobe Suite"],
      demoLink: "https://example.com",
      githubLink: "https://github.com"
    },
    {
      id: 8,
      title: "Smart Home IoT App",
      category: "Mobile Apps",
      description: "Intelligent home automation mobile application with device control, energy monitoring, security features, and voice command integration for modern smart homes.",
      image: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800",
      tags: ["Flutter", "IoT", "Firebase", "Voice Control", "Real-time"],
      demoLink: "https://example.com",
      githubLink: "https://github.com"
    }
  ];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section ref={sectionRef} id="portfolio" className="py-16 sm:py-20 lg:py-32 bg-gray-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-gradient-to-br from-orange-500/10 to-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-gradient-to-br from-blue-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Our <span className="bg-gradient-to-r from-orange-400 to-purple-600 bg-clip-text text-transparent">Portfolio</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
            Explore our latest projects and see how we've helped businesses transform 
            their digital presence and achieve their goals.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className={`flex flex-wrap justify-center gap-3 sm:gap-4 mb-12 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 sm:px-6 py-2 rounded-full font-medium transition-all duration-300 text-sm sm:text-base ${
                activeFilter === filter
                  ? 'bg-gradient-to-r from-orange-500 to-purple-600 text-white shadow-lg scale-105'
                  : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 hover:text-white border border-gray-700 hover:border-orange-500/50'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className={`group bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl overflow-hidden hover:border-orange-500/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-orange-500/10 cursor-pointer ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${0.5 + index * 0.1}s` }}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 flex space-x-2">
                  <button 
                    onClick={() => window.open(project.demoLink, '_blank')}
                    className="p-2 bg-white/10 backdrop-blur-sm rounded-full text-white hover:bg-white/20 transition-colors duration-300"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => window.open(project.githubLink, '_blank')}
                    className="p-2 bg-white/10 backdrop-blur-sm rounded-full text-white hover:bg-white/20 transition-colors duration-300"
                  >
                    <Github className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-4 sm:p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-orange-500 text-xs sm:text-sm font-medium">{project.category}</span>
                  <button 
                    onClick={() => window.open(project.demoLink, '_blank')}
                    className="p-1 text-gray-400 hover:text-white transition-colors duration-300"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-white mb-3 group-hover:text-orange-500 transition-colors duration-300 line-clamp-2">
                  {project.title}
                </h3>

                <p className="text-gray-300 mb-4 leading-relaxed text-sm line-clamp-3">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.slice(0, 3).map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-2 py-1 bg-gray-700/50 text-gray-300 text-xs rounded-full border border-gray-600 group-hover:border-orange-500/50 transition-colors duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className="px-2 py-1 bg-gray-700/50 text-gray-400 text-xs rounded-full border border-gray-600">
                      +{project.tags.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className={`text-center mt-12 transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <button className="bg-gradient-to-r from-orange-500 to-purple-600 text-white px-6 sm:px-8 py-3 rounded-full font-semibold hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-orange-500/25">
            View All Projects
          </button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;