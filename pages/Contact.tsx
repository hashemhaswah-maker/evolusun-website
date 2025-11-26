import React, { useState } from 'react';
import Section from '../components/Section';
import Button from '../components/Button';
import { Phone, Mail, MapPin, CheckCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormStatus('success');
    }, 1500);
  };

  if (formStatus === 'success') {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-gray-50">
        <div className="bg-white p-12 rounded-2xl shadow-xl max-w-lg text-center mx-4">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold mb-4">Request Received!</h2>
          <p className="text-gray-600 mb-8">
            Thank you for contacting EvoluSun Energy. One of our solar specialists will call you shortly to discuss your free quote.
          </p>
          <Button onClick={() => setFormStatus('idle')} variant="primary">Send Another Message</Button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="bg-solar-blue text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Get Your Free Quote</h1>
          <p className="text-xl text-blue-100">Start your journey to energy independence today.</p>
        </div>
      </div>

      <Section background="gray">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Contact EvoluSun Energy</h2>
            <p className="text-gray-600 mb-8 text-lg">
              Have questions about solar? Ready to see how much you can save? Fill out the form or give us a call. We look forward to serving you.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-solar-orange shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Phone</h3>
                  <p className="text-gray-600 mb-1">Mon-Fri, 9am - 6pm</p>
                  <a href="tel:+18133601644" className="text-xl font-bold text-solar-blue hover:text-solar-orange transition-colors">
                    (813) 360-1644
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-solar-orange shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Email</h3>
                  <p className="text-gray-600 mb-1">General Inquiries</p>
                  <a href="mailto:info@evolusunenergy.com" className="text-lg text-solar-blue hover:text-solar-orange transition-colors">
                    info@evolusunenergy.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-solar-orange shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Location</h3>
                  <p className="text-gray-600">
                    Saint Petersburg, FL<br />
                    Serving the greater Tampa Bay area
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 p-6 bg-blue-50 rounded-xl border border-blue-100">
              <h4 className="font-bold text-solar-blue mb-2">Service Area</h4>
              <p className="text-sm text-gray-600">
                We proudly serve Saint Petersburg, Clearwater, Tampa, Largo, Pinellas Park, and surrounding communities in Pinellas and Hillsborough counties.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold mb-6">Request a Consultation</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                  <input required type="text" id="firstName" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-solar-yellow focus:border-transparent outline-none transition-all" />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                  <input required type="text" id="lastName" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-solar-yellow focus:border-transparent outline-none transition-all" />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input required type="email" id="email" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-solar-yellow focus:border-transparent outline-none transition-all" />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input required type="tel" id="phone" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-solar-yellow focus:border-transparent outline-none transition-all" />
              </div>

              <div>
                <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">Property Address</label>
                <input required type="text" id="address" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-solar-yellow focus:border-transparent outline-none transition-all" />
              </div>

              <div>
                <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1">Property Type</label>
                <select id="type" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-solar-yellow focus:border-transparent outline-none transition-all bg-white">
                  <option value="residential">Residential Home</option>
                  <option value="commercial">Commercial Business</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message (Optional)</label>
                <textarea id="message" rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-solar-yellow focus:border-transparent outline-none transition-all"></textarea>
              </div>

              <Button type="submit" variant="primary" className="w-full" disabled={formStatus === 'submitting'}>
                {formStatus === 'submitting' ? 'Sending...' : 'Submit Request'}
              </Button>
              
              <p className="text-xs text-center text-gray-500 mt-4">
                By submitting this form, you agree to receive calls or texts from EvoluSun Energy at the number provided.
              </p>
            </form>
          </div>
        </div>
      </Section>
    </>
  );
};

export default Contact;