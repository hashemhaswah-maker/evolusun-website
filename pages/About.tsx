import React from 'react';
import Section from '../components/Section';
import { Target, Heart, Sun, MapPin } from 'lucide-react';

const About: React.FC = () => {
  return (
    <>
      <div className="bg-solar-gray py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">About EvoluSun Energy</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Your local experts in Saint Petersburg, dedicated to a greener, more affordable energy future.
          </p>
        </div>
      </div>

      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6 text-solar-blue">Our Story</h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              EvoluSun Energy was founded with a clear mission: to help homeowners and businesses in Florida "go green" without the confusion often associated with renewable energy. We saw a need for a solar provider that prioritized transparency, education, and genuine customer care over aggressive sales tactics.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Based right here in Saint Petersburg, we understand the unique weather patterns and energy needs of the Tampa Bay area. We've grown by sticking to our core promise: delivering top-notch service, efficient installations, and real savings for our neighbors.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Whether you are looking to slash your electric bill, secure your home with smart technology, or reduce your carbon footprint, EvoluSun is your trusted partner in the energy evolution.
            </p>
          </div>
          <div className="relative">
            <div className="absolute top-4 left-4 w-full h-full bg-solar-yellow rounded-2xl -z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800" 
              alt="EvoluSun Technician installing solar panels" 
              className="rounded-2xl shadow-lg w-full"
            />
          </div>
        </div>
      </Section>

      <Section background="gray">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Core Values</h2>
          <p className="text-gray-600">The principles that drive every installation and interaction.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: Heart, title: "Customer First", text: "We measure our success by your satisfaction. We aren't happy until you are." },
            { icon: Target, title: "Transparency", text: "No hidden fees, no confusing contracts. Just honest advice and clear savings." },
            { icon: Sun, title: "Sustainability", text: "We are passionate about protecting our beautiful Florida environment for future generations." },
            { icon: MapPin, title: "Community", text: "As a local business, we are invested in the prosperity of Saint Petersburg." }
          ].map((val, i) => (
            <div key={i} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-50 text-solar-blue rounded-full flex items-center justify-center mb-4 mx-auto">
                <val.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-center">{val.title}</h3>
              <p className="text-gray-600 text-center text-sm">{val.text}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
};

export default About;