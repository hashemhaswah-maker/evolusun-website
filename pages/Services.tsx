import React from 'react';
import Section from '../components/Section';
import Button from '../components/Button';
import { Home, Building2, ShieldCheck, PenTool, Check } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      id: 'residential',
      title: 'Residential Solar',
      icon: Home,
      image: 'https://images.unsplash.com/photo-1611365892117-00ac5ef43c90?auto=format&fit=crop&q=80&w=800',
      desc: 'Turn your roof into a power plant. Our custom residential solar systems are designed to offset your energy usage, reducing or eliminating your monthly electric bill.',
      features: [
        'Custom layout design for optimal sun exposure',
        'High-efficiency tier-1 solar panels',
        '25-year manufacturer warranties',
        'Federal tax credit assistance'
      ]
    },
    {
      id: 'commercial',
      title: 'Commercial & Business',
      icon: Building2,
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800',
      desc: 'Protect your bottom line against rising energy costs. We help businesses of all sizes switch to solar, demonstrating fiscal responsibility and environmental leadership.',
      features: [
        'ROI analysis and financial modeling',
        'Scalable systems for warehouses to offices',
        'Depreciation benefits guidance',
        'Minimal disruption during installation'
      ]
    },
    {
      id: 'smart-home',
      title: 'Smart Home & Security',
      icon: ShieldCheck,
      image: 'https://images.unsplash.com/photo-1558002038-109177381793?auto=format&fit=crop&q=80&w=800',
      desc: 'EvoluSun goes beyond just power. We integrate advanced smart home security and monitoring systems to keep your energy efficient and your family safe.',
      features: [
        'Energy consumption monitoring apps',
        'Smart thermostat integration',
        'Security cameras and smart locks',
        'Battery backup solutions'
      ]
    },
    {
      id: 'maintenance',
      title: 'Maintenance & Support',
      icon: PenTool,
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800',
      desc: 'We don’t just install and leave. Our team provides ongoing support to ensure your system operates at peak efficiency for decades to come.',
      features: [
        'Annual system performance checkups',
        'Panel cleaning services',
        'Inverter monitoring and troubleshooting',
        'Warranty claim management'
      ]
    }
  ];

  return (
    <>
      <div className="bg-solar-blue text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Comprehensive solar and energy solutions tailored for Saint Petersburg living.
          </p>
        </div>
      </div>

      <Section>
        <div className="space-y-24">
          {services.map((service, index) => (
            <div key={service.id} className={`flex flex-col lg:flex-row gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              <div className="w-full lg:w-1/2">
                <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-video group">
                   <div className="absolute inset-0 bg-solar-blue/10 group-hover:bg-transparent transition-colors z-10"></div>
                   <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                   />
                </div>
              </div>
              <div className="w-full lg:w-1/2">
                <div className="inline-flex items-center justify-center p-3 bg-solar-yellow/20 rounded-xl mb-6">
                  <service.icon className="w-8 h-8 text-solar-orange" />
                </div>
                <h2 className="text-3xl font-bold mb-4 text-gray-900">{service.title}</h2>
                <p className="text-lg text-gray-600 mb-6">{service.desc}</p>
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-500 mt-1 shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button to="/contact" variant={index % 2 === 0 ? 'primary' : 'outline'}>
                  Get a Quote for {service.title}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Section>
      
      <Section background="gray" className="text-center">
        <h2 className="text-3xl font-bold mb-6">Not sure what you need?</h2>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
          Every home is different. Schedule a free consultation, and we'll design a custom energy plan that fits your specific needs and budget.
        </p>
        <Button to="/contact" variant="primary" icon>Schedule Free Consultation</Button>
      </Section>
    </>
  );
};

export default Services;