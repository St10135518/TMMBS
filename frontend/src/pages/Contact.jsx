import React, { useState } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, CheckCircle2 } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await axios.post(`${API}/contact`, formData);
      if (response.data.success) {
        setSubmitSuccess(true);
        setFormData({ name: '', email: '', phone: '', company: '', message: '' });
        setTimeout(() => setSubmitSuccess(false), 5000);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Failed to submit form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${API}/newsletter/subscribe`, { email: newsletterEmail });
      if (response.data.success) {
        setNewsletterSuccess(true);
        setNewsletterEmail('');
        setTimeout(() => setNewsletterSuccess(false), 5000);
      }
    } catch (error) {
      console.error('Error subscribing:', error);
      alert('Failed to subscribe. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-[#1e3a5f] via-[#2c4d73] to-[#1e3a5f]">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab"
            alt="Contact Us"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight font-['Playfair_Display']">
              Get in Touch
            </h1>
            <p className="text-xl text-gray-100 leading-relaxed">
              Ready to transform your business? Contact TMMBS today and let's start the conversation.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Information */}
            <div>
              <h2 className="text-4xl font-bold text-[#1e3a5f] mb-8 font-['Playfair_Display']">Contact Information</h2>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                We're here to help. Reach out to us through any of the following channels, and our team will get back to you promptly.
              </p>

              <div className="space-y-6 mb-12">
                <Card className="border-0 bg-gray-50 hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6 flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#1e3a5f] to-[#2c4d73] rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#1e3a5f] mb-2">Office Address</h3>
                      <p className="text-gray-700 leading-relaxed">
                        140 West St, Sandhurst<br />
                        Sandton, 2196, South Africa<br />
                        Webber Wentzel Building
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 bg-gray-50 hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6 flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#1e3a5f] to-[#2c4d73] rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#1e3a5f] mb-2">Phone Number</h3>
                      <a href="tel:0100352779" className="text-gray-700 hover:text-[#d4af37] transition-colors">
                        010 035 2779
                      </a>
                      <p className="text-sm text-gray-600 mt-1">Click to call</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 bg-gray-50 hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6 flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#1e3a5f] to-[#2c4d73] rounded-full flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#1e3a5f] mb-2">Email Address</h3>
                      <a href="mailto:info@tmmbs.co.za" className="text-gray-700 hover:text-[#d4af37] transition-colors">
                        info@tmmbs.co.za
                      </a>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 bg-gray-50 hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6 flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#1e3a5f] to-[#2c4d73] rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#1e3a5f] mb-2">Business Hours</h3>
                      <p className="text-gray-700">
                        Monday - Friday: 09:00 - 17:00<br />
                        Saturday - Sunday: Closed
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* WhatsApp Button */}
              <a
                href="https://wa.me/27100352779"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-3 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-md font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Contact Form */}
            <div>
              <Card className="border-0 shadow-2xl">
                <CardContent className="p-8">
                  <h3 className="text-3xl font-bold text-[#1e3a5f] mb-2 font-['Playfair_Display']">Send Us a Message</h3>
                  <p className="text-gray-600 mb-8">Fill out the form below and we'll get back to you shortly.</p>
                  
                  {submitSuccess && (
                    <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-md flex items-center space-x-3 animate-in fade-in slide-in-from-top-2 duration-300">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <p className="text-green-800 text-sm">Thank you! Your message has been sent successfully. We'll be in touch soon.</p>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <Label htmlFor="name" className="text-[#1e3a5f] font-medium mb-2 block">Full Name *</Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-gray-300 focus:border-[#1e3a5f] focus:ring-[#1e3a5f]"
                        placeholder="John Doe"
                      />
                    </div>

                    <div>
                      <Label htmlFor="email" className="text-[#1e3a5f] font-medium mb-2 block">Email Address *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-gray-300 focus:border-[#1e3a5f] focus:ring-[#1e3a5f]"
                        placeholder="john@company.com"
                      />
                    </div>

                    <div>
                      <Label htmlFor="phone" className="text-[#1e3a5f] font-medium mb-2 block">Phone Number *</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-gray-300 focus:border-[#1e3a5f] focus:ring-[#1e3a5f]"
                        placeholder="+27 10 123 4567"
                      />
                    </div>

                    <div>
                      <Label htmlFor="company" className="text-[#1e3a5f] font-medium mb-2 block">Company Name</Label>
                      <Input
                        id="company"
                        name="company"
                        type="text"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-gray-300 focus:border-[#1e3a5f] focus:ring-[#1e3a5f]"
                        placeholder="Your Company"
                      />
                    </div>

                    <div>
                      <Label htmlFor="message" className="text-[#1e3a5f] font-medium mb-2 block">Message *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        required
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={5}
                        className="w-full px-4 py-3 border-gray-300 focus:border-[#1e3a5f] focus:ring-[#1e3a5f] resize-none"
                        placeholder="Tell us about your business needs..."
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[#1e3a5f] hover:bg-[#2c4d73] text-white px-8 py-6 text-lg rounded-md font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                      <Send className="ml-2 w-5 h-5" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1e3a5f] mb-4 font-['Playfair_Display']">Find Us</h2>
            <p className="text-xl text-gray-600">Visit our office in Sandton, South Africa</p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3582.956364646548!2d28.047916!3d-26.107756!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e950c68f0e2c1c7%3A0x7c0d0e7b6c6c0c0c!2s140%20West%20St%2C%20Sandhurst%2C%20Sandton%2C%202196%2C%20South%20Africa!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              title="TMMBS Office Location"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gradient-to-br from-[#1e3a5f] via-[#2c4d73] to-[#1e3a5f] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-['Playfair_Display']">Stay Informed</h2>
          <p className="text-xl text-gray-100 mb-8 leading-relaxed">
            Subscribe to our newsletter for business insights, industry trends, and consulting tips.
          </p>
          
          {newsletterSuccess && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-md flex items-center justify-center space-x-3 animate-in fade-in slide-in-from-top-2 duration-300 max-w-md mx-auto">
              <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
              <p className="text-green-800 text-sm">Successfully subscribed! Check your email for confirmation.</p>
            </div>
          )}

          <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
            <Input
              type="email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="flex-1 px-6 py-4 text-lg rounded-md border-0 focus:ring-2 focus:ring-[#d4af37] text-gray-900"
            />
            <Button
              type="submit"
              className="bg-[#d4af37] hover:bg-[#f4d03f] text-[#1e3a5f] px-8 py-4 text-lg rounded-md font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              Subscribe
            </Button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;