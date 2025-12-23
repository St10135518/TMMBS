import React from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Target, Users, TrendingUp, Award, ArrowRight, CheckCircle2, Building2, FileText, Briefcase, LineChart } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Target,
      title: 'Business Strategy & Advisory',
      description: 'Strategic planning and execution to drive sustainable business growth and competitive advantage.',
      image: 'https://images.unsplash.com/photo-1758691736424-4b4273948341',
      features: [
        'Strategic Business Planning',
        'Market Analysis & Research',
        'Competitive Strategy Development',
        'Growth Strategy Formulation',
        'Business Model Innovation',
      ]
    },
    {
      icon: Users,
      title: 'Management Consulting',
      description: 'Expert guidance on organizational structure, operations, and leadership development.',
      image: 'https://images.unsplash.com/photo-1758518731706-be5d5230e5a5',
      features: [
        'Organizational Design & Development',
        'Change Management',
        'Leadership Development Programs',
        'Performance Management Systems',
        'Operational Excellence',
      ]
    },
    {
      icon: TrendingUp,
      title: 'Business Development Support',
      description: 'Comprehensive support to identify opportunities and accelerate business expansion.',
      image: 'https://images.unsplash.com/photo-1760346546771-a81d986459ff',
      features: [
        'Market Entry Strategy',
        'Partnership Development',
        'Sales Strategy & Optimization',
        'Customer Acquisition Planning',
        'Revenue Growth Initiatives',
      ]
    },
    {
      icon: Award,
      title: 'Corporate Advisory Services',
      description: 'Professional advisory on mergers, acquisitions, and corporate governance excellence.',
      image: 'https://images.unsplash.com/photo-1573167507387-6b4b98cb7c13',
      features: [
        'Mergers & Acquisitions Advisory',
        'Corporate Governance',
        'Risk Management',
        'Financial Structuring',
        'Regulatory Compliance',
      ]
    },
  ];

  const additionalServices = [
    {
      icon: Building2,
      title: 'Corporate Restructuring',
      description: 'Transform your organization for improved efficiency and profitability.'
    },
    {
      icon: FileText,
      title: 'Business Process Optimization',
      description: 'Streamline operations to reduce costs and enhance productivity.'
    },
    {
      icon: Briefcase,
      title: 'Executive Coaching',
      description: 'Develop leadership skills for sustainable organizational success.'
    },
    {
      icon: LineChart,
      title: 'Performance Analytics',
      description: 'Data-driven insights for informed decision-making and growth.'
    },
  ];

  const process = [
    {
      step: '01',
      title: 'Discovery',
      description: 'We begin by understanding your business, challenges, and objectives through in-depth consultation.'
    },
    {
      step: '02',
      title: 'Analysis',
      description: 'Our experts conduct comprehensive analysis to identify opportunities and develop strategic recommendations.'
    },
    {
      step: '03',
      title: 'Strategy',
      description: 'We create customized strategies and actionable plans tailored to your specific business needs.'
    },
    {
      step: '04',
      title: 'Implementation',
      description: 'We work alongside your team to execute strategies and ensure successful outcomes.'
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-[#1e3a5f] via-[#2c4d73] to-[#1e3a5f]">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab"
            alt="Services"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight font-['Playfair_Display']">
              Our Services
            </h1>
            <p className="text-xl text-gray-100 leading-relaxed">
              Comprehensive consulting solutions designed to drive your business forward and achieve exceptional results.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl group">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/80 to-transparent"></div>
                    <div className="absolute bottom-8 left-8">
                      <div className="w-16 h-16 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center">
                        <service.icon className="w-8 h-8 text-[#1e3a5f]" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <h2 className="text-4xl font-bold text-[#1e3a5f] mb-4 font-['Playfair_Display']">{service.title}</h2>
                  <p className="text-lg text-gray-700 mb-8 leading-relaxed">{service.description}</p>
                  <div className="space-y-3 mb-8">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start space-x-3">
                        <CheckCircle2 className="w-5 h-5 text-[#d4af37] flex-shrink-0 mt-1" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Link to="/contact">
                    <Button className="bg-[#1e3a5f] hover:bg-[#2c4d73] text-white px-8 py-6 text-lg rounded-md font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                      Learn More
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#1e3a5f] mb-4 font-['Playfair_Display']">Additional Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Expanding our support to meet all your business consulting needs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {additionalServices.map((service, index) => (
              <Card key={index} className="border-0 bg-white hover:shadow-2xl transition-all duration-300 group">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#1e3a5f] to-[#2c4d73] rounded-full flex items-center justify-center mx-auto mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1e3a5f] mb-4 group-hover:text-[#d4af37] transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#1e3a5f] mb-4 font-['Playfair_Display']">Our Consulting Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A proven methodology for delivering exceptional results
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <div key={index} className="relative">
                <Card className="border-0 bg-gray-50 hover:shadow-xl transition-all duration-300 h-full group">
                  <CardContent className="p-8">
                    <div className="text-6xl font-bold text-[#d4af37]/20 mb-4 font-['Playfair_Display'] group-hover:text-[#d4af37]/40 transition-colors duration-300">
                      {item.step}
                    </div>
                    <h3 className="text-2xl font-bold text-[#1e3a5f] mb-4 group-hover:text-[#d4af37] transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">{item.description}</p>
                  </CardContent>
                </Card>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ArrowRight className="w-8 h-8 text-[#d4af37]" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#1e3a5f] via-[#2c4d73] to-[#1e3a5f] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-['Playfair_Display']">Ready to Get Started?</h2>
          <p className="text-xl text-gray-100 mb-10 leading-relaxed">
            Let's discuss how TMMBS can help transform your business and achieve your goals.
          </p>
          <Link to="/contact">
            <Button className="bg-[#d4af37] hover:bg-[#f4d03f] text-[#1e3a5f] px-10 py-6 text-lg rounded-md font-semibold shadow-2xl hover:shadow-[#d4af37]/50 transform hover:scale-105 transition-all duration-300">
              Schedule Your Consultation
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;