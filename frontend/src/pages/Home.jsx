import React from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { ArrowRight, Target, Users, TrendingUp, Award, Star, CheckCircle2, Phone, MessageCircle } from 'lucide-react';

const Home = () => {
  const services = [
    {
      icon: Target,
      title: 'Business Strategy & Advisory',
      description: 'Strategic planning and execution to drive sustainable business growth and competitive advantage.',
      image: 'https://images.unsplash.com/photo-1758691736424-4b4273948341'
    },
    {
      icon: Users,
      title: 'Management Consulting',
      description: 'Expert guidance on organizational structure, operations, and leadership development.',
      image: 'https://images.unsplash.com/photo-1758518731706-be5d5230e5a5'
    },
    {
      icon: TrendingUp,
      title: 'Business Development Support',
      description: 'Comprehensive support to identify opportunities and accelerate business expansion.',
      image: 'https://images.unsplash.com/photo-1760346546771-a81d986459ff'
    },
    {
      icon: Award,
      title: 'Corporate Advisory Services',
      description: 'Professional advisory on mergers, acquisitions, and corporate governance excellence.',
      image: 'https://images.unsplash.com/photo-1573167507387-6b4b98cb7c13'
    },
  ];

  const testimonials = [
    {
      name: 'Sarah M.',
      role: 'CEO, Tech Solutions',
      rating: 5,
      text: 'Great services. TMMBS transformed our business strategy and delivered exceptional results.',
    },
    {
      name: 'John D.',
      role: 'Managing Director',
      rating: 5,
      text: 'World Class. The team at TMMBS provided invaluable insights that drove our growth.',
    },
    {
      name: 'Linda K.',
      role: 'Business Owner',
      rating: 5,
      text: 'Professional, knowledgeable, and results-driven. Highly recommend their services.',
    },
    {
      name: 'Michael P.',
      role: 'Finance Director',
      rating: 5,
      text: 'Outstanding consulting services. TMMBS exceeded our expectations in every way.',
    },
  ];

  const whyChooseUs = [
    { icon: Award, title: '5-Star Client Satisfaction', description: 'Consistently rated 5.0 by our clients' },
    { icon: Users, title: 'Professional Expertise', description: 'Seasoned consultants with deep industry knowledge' },
    { icon: CheckCircle2, title: 'World-Class Service', description: 'Excellence in every engagement' },
    { icon: TrendingUp, title: 'Proven Results', description: 'Track record of driving business success' },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-[#1e3a5f] via-[#2c4d73] to-[#1e3a5f] opacity-95"></div>
          <img
            src="https://images.unsplash.com/39/lIZrwvbeRuuzqOoWJUEn_Photoaday_CSD%20%281%20of%201%29-5.jpg"
            alt="Professional consulting"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <Star className="w-4 h-4 text-[#d4af37] fill-[#d4af37]" />
              <span className="text-white text-sm font-medium">5.0 Star Rated Consulting Firm</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight font-['Playfair_Display'] animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
              Transform Your Business with
              <span className="block text-[#d4af37] mt-2">World-Class Consulting</span>
            </h1>
            <p className="text-xl text-gray-100 mb-10 leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
              TMMBS delivers exceptional business management consulting services in Sandton, South Africa. We partner with you to achieve sustainable growth and operational excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
              <Link to="/contact">
                <Button className="bg-[#d4af37] hover:bg-[#f4d03f] text-[#1e3a5f] px-8 py-6 text-lg rounded-md font-semibold shadow-2xl hover:shadow-[#d4af37]/50 transform hover:scale-105 transition-all duration-300">
                  Book a Consultation
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <a href="tel:0100352779">
                <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-[#1e3a5f] px-8 py-6 text-lg rounded-md font-semibold backdrop-blur-md transform hover:scale-105 transition-all duration-300">
                  <Phone className="mr-2 w-5 h-5" />
                  010 035 2779
                </Button>
              </a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent z-10"></div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#1e3a5f] mb-4 font-['Playfair_Display']">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive consulting solutions tailored to your business needs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="group hover:shadow-2xl transition-all duration-300 overflow-hidden border-0 bg-white">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f] to-transparent opacity-60"></div>
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm p-3 rounded-lg">
                    <service.icon className="w-8 h-8 text-[#1e3a5f]" />
                  </div>
                </div>
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-[#1e3a5f] mb-3 group-hover:text-[#d4af37] transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-4">{service.description}</p>
                  <Link to="/services" className="inline-flex items-center text-[#1e3a5f] hover:text-[#d4af37] font-medium transition-colors duration-200">
                    Learn More
                    <ArrowRight className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-200" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#1e3a5f] mb-4 font-['Playfair_Display']">Why Choose TMMBS</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Excellence, expertise, and commitment to your success
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => (
              <Card key={index} className="text-center hover:shadow-xl transition-all duration-300 border-0 bg-gray-50 group">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#1e3a5f] to-[#2c4d73] rounded-full flex items-center justify-center mx-auto mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1e3a5f] mb-3 group-hover:text-[#d4af37] transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-gradient-to-br from-gray-900 to-[#1e3a5f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 font-['Playfair_Display']">What Our Clients Say</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Trusted by businesses across South Africa
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-white/95 backdrop-blur-sm hover:bg-white hover:shadow-2xl transition-all duration-300 border-0">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#d4af37] text-[#d4af37]" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-6 leading-relaxed">"{testimonial.text}"</p>
                  <div>
                    <p className="font-semibold text-[#1e3a5f]">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#1e3a5f] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab"
            alt="Corporate"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-['Playfair_Display']">Ready to Transform Your Business?</h2>
          <p className="text-xl text-gray-200 mb-10 leading-relaxed">
            Contact TMMBS today and discover how our world-class consulting services can drive your success.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button className="bg-[#d4af37] hover:bg-[#f4d03f] text-[#1e3a5f] px-8 py-6 text-lg rounded-md font-semibold shadow-2xl hover:shadow-[#d4af37]/50 transform hover:scale-105 transition-all duration-300">
                Schedule Consultation
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <a href="https://wa.me/27100352779" target="_blank" rel="noopener noreferrer">
              <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg rounded-md font-semibold shadow-2xl transform hover:scale-105 transition-all duration-300">
                <MessageCircle className="mr-2 w-5 h-5" />
                WhatsApp Us
              </Button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;