import React, { useEffect, useRef, useState } from 'react';
import { Target, Users, Lightbulb, Award } from 'lucide-react';

const About = () => {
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

  const values = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Mission Driven",
      description: "We're committed to delivering solutions that make a real impact on your business growth."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Client Focused",
      description: "Your success is our success. We build long-term partnerships based on trust and results."
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Innovation First",
      description: "We stay ahead of technology trends to provide cutting-edge solutions for tomorrow's challenges."
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Quality Assured",
      description: "Every project undergoes rigorous testing and quality checks to ensure excellence."
    }
  ];

  return (
    <section ref={sectionRef} id="about" className="py-16 sm:py-20 lg:py-32 bg-gray-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-gradient-to-br from-orange-500/10 to-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-gradient-to-br from-blue-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            About <span className="bg-gradient-to-r from-orange-400 to-purple-600 bg-clip-text text-transparent">Nexus Hive Global</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
            We're a forward-thinking technology company dedicated to transforming businesses 
            through innovative digital solutions and strategic thinking.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          {/* Left Column - Text */}
          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6">
              Empowering Businesses with Technology
            </h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              At Nexus Hive Global, we believe that technology should be a catalyst for growth, not a barrier. 
              Our team of experienced developers, designers, and strategists work together to create 
              digital solutions that are not just functional, but transformative.
            </p>
            <p className="text-gray-300 mb-8 leading-relaxed">
              From startups looking to make their mark to established enterprises seeking digital 
              transformation, we provide the expertise and innovation needed to thrive in today's 
              competitive landscape.
            </p>
            
            {/* Key Stats */}
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-4 hover:border-orange-500/50 transition-all duration-300 hover:scale-105 group">
                <div className="text-2xl font-bold text-white group-hover:text-orange-500 transition-colors duration-300">99%</div>
                <div className="text-gray-400 text-sm">Client Satisfaction</div>
              </div>
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-4 hover:border-orange-500/50 transition-all duration-300 hover:scale-105 group">
                <div className="text-2xl font-bold text-white group-hover:text-orange-500 transition-colors duration-300">24h</div>
                <div className="text-gray-400 text-sm">Average Response</div>
              </div>
            </div>
          </div>

          {/* Right Column - Visual */}
          <div className={`relative transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 sm:p-8 border border-gray-700 hover:border-orange-500/50 transition-all duration-300 group">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <div className="h-2 bg-gray-600 rounded w-32 group-hover:bg-gradient-to-r group-hover:from-orange-500 group-hover:to-purple-600 transition-all duration-300"></div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-orange-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                  <div className="h-2 bg-gray-600 rounded w-48 group-hover:bg-gradient-to-r group-hover:from-orange-500 group-hover:to-purple-600 transition-all duration-300"></div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
                  <div className="h-2 bg-gray-600 rounded w-40 group-hover:bg-gradient-to-r group-hover:from-orange-500 group-hover:to-purple-600 transition-all duration-300"></div>
                </div>
                <div className="mt-6 p-4 bg-gradient-to-r from-orange-500/10 to-purple-600/10 rounded-xl border border-orange-500/20 group-hover:border-orange-500/50 transition-all duration-300">
                  <div className="text-center">
                    <div className="text-xl sm:text-2xl font-bold text-white mb-2">Think for an Angle</div>
                    <div className="text-gray-300 text-sm">Our unique approach to problem-solving</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-orange-500 to-purple-600 rounded-xl opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
          </div>
        </div>

        {/* Values Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className={`group bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:border-orange-500/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-orange-500/10 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${0.7 + index * 0.1}s` }}
            >
              <div className="text-orange-500 mb-4 group-hover:text-purple-500 transition-colors duration-300 group-hover:scale-110 transform">
                {value.icon}
              </div>
              <h4 className="text-lg sm:text-xl font-semibold text-white mb-3 group-hover:text-orange-500 transition-colors duration-300">{value.title}</h4>
              <p className="text-gray-300 text-sm leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;