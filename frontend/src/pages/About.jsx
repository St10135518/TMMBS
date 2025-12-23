import React from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Target, Users, Heart, TrendingUp, Award, ArrowRight, CheckCircle2, Lightbulb } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Award,
      title: 'Excellence',
      description: 'We are committed to delivering world-class consulting services that exceed expectations and drive measurable results.'
    },
    {
      icon: Heart,
      title: 'Integrity',
      description: 'We operate with the highest ethical standards, building trust through transparency and honest communication.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'We embrace creative solutions and cutting-edge strategies to keep our clients ahead of the competition.'
    },
    {
      icon: Users,
      title: 'Partnership',
      description: 'We believe in collaborative relationships, working closely with clients as true partners in their success.'
    },
  ];

  const stats = [
    { number: '100+', label: 'Clients Served' },
    { number: '5.0', label: 'Star Rating' },
    { number: '15+', label: 'Years Experience' },
    { number: '98%', label: 'Client Retention' },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-[#1e3a5f] via-[#2c4d73] to-[#1e3a5f]">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1758520144420-3e5b22e9b9a4"
            alt="About TMMBS"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight font-['Playfair_Display']">
              About TMMBS
            </h1>
            <p className="text-xl text-gray-100 leading-relaxed">
              Building business excellence through strategic consulting and professional advisory services in South Africa.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="text-5xl md:text-6xl font-bold text-[#1e3a5f] mb-2 font-['Playfair_Display'] group-hover:text-[#d4af37] transition-colors duration-300">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-[#1e3a5f] mb-6 font-['Playfair_Display']">Our Story</h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                TMMBS is a premier business management consulting firm located in the heart of Sandton, South Africa. We specialize in providing comprehensive consulting services that transform businesses and drive sustainable growth.
              </p>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                With our office in the prestigious Webber Wentzel Building on West Street, we serve businesses across South Africa and beyond. Our team of experienced consultants brings deep industry knowledge and a proven track record of success.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                We have earned a 5.0-star rating from our clients through our unwavering commitment to excellence, integrity, and delivering measurable results. Every engagement is approached with professionalism and a dedication to exceeding expectations.
              </p>
            </div>
            <div className="relative">
              <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1758691736424-4b4273948341"
                  alt="TMMBS Team"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/60 to-transparent"></div>
              </div>
              <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-gradient-to-br from-[#d4af37] to-[#f4d03f] rounded-2xl opacity-20 blur-3xl"></div>
              <div className="absolute -top-8 -right-8 w-64 h-64 bg-gradient-to-br from-[#1e3a5f] to-[#2c4d73] rounded-2xl opacity-20 blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <Card className="border-0 bg-gradient-to-br from-[#1e3a5f] to-[#2c4d73] text-white shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-[1.02]">
              <CardContent className="p-10">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mb-6">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold mb-4 font-['Playfair_Display']">Our Mission</h3>
                <p className="text-gray-100 leading-relaxed text-lg">
                  To empower businesses with strategic insights, innovative solutions, and professional guidance that drives sustainable growth and operational excellence. We are committed to being trusted partners in our clients' success journey.
                </p>
              </CardContent>
            </Card>
            <Card className="border-0 bg-gradient-to-br from-[#d4af37] to-[#f4d03f] text-[#1e3a5f] shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-[1.02]">
              <CardContent className="p-10">
                <div className="w-16 h-16 bg-[#1e3a5f]/20 backdrop-blur-md rounded-full flex items-center justify-center mb-6">
                  <TrendingUp className="w-8 h-8 text-[#1e3a5f]" />
                </div>
                <h3 className="text-3xl font-bold mb-4 font-['Playfair_Display']">Our Vision</h3>
                <p className="leading-relaxed text-lg">
                  To be recognized as South Africa's leading business management consulting firm, known for delivering world-class services that transform businesses and create lasting value for our clients and their stakeholders.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#1e3a5f] mb-4 font-['Playfair_Display']">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="border-0 bg-white hover:shadow-2xl transition-all duration-300 group">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#1e3a5f] to-[#2c4d73] rounded-full flex items-center justify-center mx-auto mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#1e3a5f] mb-4 group-hover:text-[#d4af37] transition-colors duration-300">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="py-24 bg-gradient-to-br from-[#1e3a5f] via-[#2c4d73] to-[#1e3a5f] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 font-['Playfair_Display']">Our Commitment to Excellence</h2>
            <p className="text-xl text-gray-100 mb-12 leading-relaxed">
              At TMMBS, we don't just offer consulting services—we forge partnerships built on trust, transparency, and a shared commitment to your success.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="flex flex-col items-center">
                <CheckCircle2 className="w-12 h-12 text-[#d4af37] mb-4" />
                <h3 className="text-lg font-semibold mb-2">Client-Focused</h3>
                <p className="text-gray-300 text-sm">Your success is our priority</p>
              </div>
              <div className="flex flex-col items-center">
                <CheckCircle2 className="w-12 h-12 text-[#d4af37] mb-4" />
                <h3 className="text-lg font-semibold mb-2">Results-Driven</h3>
                <p className="text-gray-300 text-sm">Measurable outcomes that matter</p>
              </div>
              <div className="flex flex-col items-center">
                <CheckCircle2 className="w-12 h-12 text-[#d4af37] mb-4" />
                <h3 className="text-lg font-semibold mb-2">Always Available</h3>
                <p className="text-gray-300 text-sm">Support when you need it most</p>
              </div>
            </div>
            <Link to="/contact">
              <Button className="bg-[#d4af37] hover:bg-[#f4d03f] text-[#1e3a5f] px-10 py-6 text-lg rounded-md font-semibold shadow-2xl hover:shadow-[#d4af37]/50 transform hover:scale-105 transition-all duration-300">
                Work With Us
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;