import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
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

  const testimonials = [
    {
      id: 1,
      name: "Ahmed Hassan",
      position: "CEO & Founder",
      company: "TechVision Solutions",
      rating: 5,
      text: "Nexus Hive Global transformed our digital presence completely. Their innovative approach and attention to detail exceeded our expectations. The team's expertise in modern technologies helped us scale our business efficiently and reach new heights.",
      avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100"
    },
    {
      id: 2,
      name: "Fatima Khan",
      position: "Business Owner",
      company: "Digital Dynamics Pakistan",
      rating: 5,
      text: "Working with Nexus Hive Global was a game-changer for our company. They delivered a robust, scalable solution that perfectly aligned with our business goals. Their technical expertise and professional approach is truly unmatched in the industry.",
      avatar: "https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=100"
    },
    {
      id: 3,
      name: "Muhammad Ali",
      position: "Managing Director",
      company: "InnovateHub Enterprises",
      rating: 5,
      text: "The team at Nexus Hive Global is phenomenal. They took our complex requirements and delivered an elegant solution that our customers absolutely love. Their communication skills and project management approach are absolutely top-notch.",
      avatar: "https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg?auto=compress&cs=tinysrgb&w=100"
    },
    {
      id: 4,
      name: "Ayesha Malik",
      position: "Founder & CEO",
      company: "GrowthTech Solutions",
      rating: 5,
      text: "Nexus Hive Global's digital transformation expertise helped us modernize our entire business operations. The results speak for themselves - improved efficiency, better user experience, significant cost savings, and increased customer satisfaction.",
      avatar: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=100"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section ref={sectionRef} id="testimonials" className="py-16 sm:py-20 lg:py-32 bg-gray-800 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/3 w-64 h-64 bg-gradient-to-br from-orange-500/10 to-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/3 w-64 h-64 bg-gradient-to-br from-blue-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            What Our <span className="bg-gradient-to-r from-orange-400 to-purple-600 bg-clip-text text-transparent">Clients Say</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our clients have to say about 
            their experience working with Nexus Hive Global.
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className={`relative max-w-4xl mx-auto transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Main Testimonial */}
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 sm:p-8 lg:p-12 text-center relative overflow-hidden hover:border-orange-500/50 transition-all duration-300 group">
            {/* Background Quote */}
            <div className="absolute top-4 left-4 sm:left-8 text-orange-500/20 group-hover:text-orange-500/30 transition-colors duration-300">
              <Quote className="w-12 h-12 sm:w-16 sm:h-16" />
            </div>

            {/* Stars */}
            <div className="flex justify-center mb-6">
              {[...Array(testimonials[currentSlide].rating)].map((_, index) => (
                <Star key={index} className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400 fill-current animate-pulse" style={{ animationDelay: `${index * 0.1}s` }} />
              ))}
            </div>

            {/* Testimonial Text */}
            <p className="text-base sm:text-lg lg:text-xl text-gray-300 mb-8 leading-relaxed italic">
              "{testimonials[currentSlide].text}"
            </p>

            {/* Client Info */}
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <img
                src={testimonials[currentSlide].avatar}
                alt={testimonials[currentSlide].name}
                className="w-16 h-16 rounded-full border-2 border-orange-500 group-hover:border-purple-500 transition-colors duration-300"
              />
              <div className="text-center sm:text-left">
                <h4 className="text-white font-semibold text-lg group-hover:text-orange-500 transition-colors duration-300">{testimonials[currentSlide].name}</h4>
                <p className="text-gray-400">{testimonials[currentSlide].position}</p>
                <p className="text-orange-500 text-sm">{testimonials[currentSlide].company}</p>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center space-x-4 mt-8">
            <button
              onClick={prevSlide}
              className="p-3 bg-gray-800/50 border border-gray-700 rounded-full text-white hover:bg-gray-700/50 hover:border-orange-500/50 transition-all duration-300 hover:scale-110"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            <button
              onClick={nextSlide}
              className="p-3 bg-gray-800/50 border border-gray-700 rounded-full text-white hover:bg-gray-700/50 hover:border-orange-500/50 transition-all duration-300 hover:scale-110"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>

          {/* Slide Indicators */}
          <div className="flex justify-center space-x-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? 'bg-gradient-to-r from-orange-500 to-purple-600 w-8'
                    : 'bg-gray-600 w-2 hover:bg-gray-500'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;