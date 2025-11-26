import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Zap, 
  ShieldCheck, 
  DollarSign, 
  Sun, 
  Home as HomeIcon, 
  Building2, 
  Lock, 
  BarChart3,
  CheckCircle2,
  Star,
  Phone
} from 'lucide-react';
import Button from '../components/Button';
import Section from '../components/Section';

const Home: React.FC = () => {
  return (
    <>
      {/* Hero Section */}
      <div className="relative bg-solar-blue text-white overflow-hidden">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=1920" 
            alt="Solar Panels on Roof" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-solar-blue/90 to-solar-blue/60"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 lg:py-40">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
              Power Your Home with <span className="text-solar-yellow">Smart Solar Energy</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed max-w-2xl">
              Save money, increase your property value, and go green with Saint Petersburg's most trusted solar experts. Professional installation, local expertise, and smart home integration.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button to="/contact" variant="primary" icon>
                Get a Free Solar Quote
              </Button>
              <Button to="/services" variant="outline">
                Explore Our Services
              </Button>
            </div>
            <div className="mt-8 flex items-center gap-2 text-solar-yellow font-semibold">
              <div className="flex -space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <span className="text-white ml-2">5-Star Rated in St. Pete</span>
            </div>
          </div>
        </div>
        
        {/* Curve Separator */}
        <div className="absolute bottom-0 w-full overflow-hidden leading-none">
          <svg className="relative block w-full h-12 md:h-24" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
              <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-white"></path>
          </svg>
        </div>
      </div>

      {/* Benefits Section */}
      <Section className="-mt-12 relative z-20 pt-0">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { 
              icon: DollarSign, 
              title: "Lower Energy Bills", 
              desc: "Significantly reduce or even eliminate your monthly electricity costs from day one." 
            },
            { 
              icon: ShieldCheck, 
              title: "Top-Rated Service", 
              desc: "Experience 5-star support from a team that goes the extra mile for every customer." 
            },
            { 
              icon: Zap, 
              title: "Fast Installation", 
              desc: "Quick, efficient, and professional installation by our knowledgeable local team." 
            }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-solar-yellow hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 bg-yellow-100 rounded-full flex items-center justify-center mb-6">
                <item.icon className="w-7 h-7 text-solar-orange" />
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Why EvoluSun */}
      <Section background="gray">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <img 
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800" 
              alt="Modern home with clean energy" 
              className="rounded-2xl shadow-lg w-full h-auto"
            />
          </div>
          <div className="order-1 lg:order-2">
            <h4 className="text-solar-orange font-bold uppercase tracking-wider mb-2">Why EvoluSun Energy?</h4>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">Your Local Partner in Energy Independence</h2>
            <p className="text-gray-600 mb-6 text-lg">
              We aren't just selling panels; we're helping Saint Petersburg homeowners and businesses take control of their energy future. Our mission is simple: help you save money while making the switch to clean, renewable power.
            </p>
            <ul className="space-y-4 mb-8">
              {[
                "Expertise in Florida's unique climate and solar needs",
                "Seamless integration with smart home security",
                "Transparent pricing and honest savings estimates",
                "Complete support from permitting to activation"
              ].map((point, i) => (
                <li key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-solar-green text-green-600 shrink-0" />
                  <span className="text-gray-700 font-medium">{point}</span>
                </li>
              ))}
            </ul>
            <Button to="/about" variant="secondary">Learn More About Us</Button>
          </div>
        </div>
      </Section>

      {/* Services Preview */}
      <Section>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Comprehensive Energy Solutions</h2>
          <p className="text-gray-600 text-lg">From residential rooftops to commercial arrays and smart security, we have the expertise to handle it all.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: HomeIcon, title: "Residential Solar", text: "Custom home systems designed for maximum savings." },
            { icon: Building2, title: "Commercial Solar", text: "Scaleable energy solutions for businesses of all sizes." },
            { icon: Lock, title: "Smart Home Security", text: "Integrate solar with advanced home monitoring systems." },
            { icon: BarChart3, title: "Maintenance", text: "System checkups, cleaning, and performance monitoring." }
          ].map((service, i) => (
            <div key={i} className="group p-6 rounded-xl border border-gray-100 hover:border-solar-yellow hover:shadow-lg transition-all text-center">
              <div className="w-12 h-12 mx-auto bg-blue-50 text-solar-blue rounded-full flex items-center justify-center mb-4 group-hover:bg-solar-yellow group-hover:text-solar-blue transition-colors">
                <service.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold mb-2">{service.title}</h3>
              <p className="text-gray-600 text-sm mb-4">{service.text}</p>
              <Link to="/services" className="text-solar-orange font-semibold text-sm hover:underline">Learn more &rarr;</Link>
            </div>
          ))}
        </div>
      </Section>

      {/* Testimonials Snippet */}
      <Section background="blue" className="text-white">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Trusted by Your Neighbors</h2>
          <p className="text-blue-100">See what St. Pete residents are saying about EvoluSun.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { quote: "Top notch customer service! They walked me through every step and were willing to go the extra mile.", name: "Michael P." },
            { quote: "The installation was incredibly quick and efficient. The team was knowledgeable and very professional.", name: "Sarah J." },
            { quote: "I'm already seeing savings on my bill. Highly recommend EvoluSun for anyone looking to go green.", name: "David R." }
          ].map((t, i) => (
            <div key={i} className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20">
              <div className="flex text-solar-yellow mb-4">
                {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="italic text-gray-100 mb-6">"{t.quote}"</p>
              <div className="font-bold text-white">- {t.name}</div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Button to="/testimonials" variant="white">Read More Reviews</Button>
        </div>
      </Section>

      {/* How It Works */}
      <Section>
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Simple 4-Step Process</h2>
          <p className="text-gray-600">Going solar is easier than you think.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-8 left-0 w-full h-0.5 bg-gray-200 -z-10 transform translate-y-4"></div>
          
          {[
            { step: "1", title: "Free Consultation", desc: "We analyze your energy usage and roof viability." },
            { step: "2", title: "Custom Design", desc: "Our engineers design a system optimized for your home." },
            { step: "3", title: "Installation", desc: "Professional install in 1-2 days with zero hassle." },
            { step: "4", title: "Power Up", desc: "Turn on your system and start saving money immediately." }
          ].map((s, i) => (
            <div key={i} className="bg-white p-4 text-center">
              <div className="w-16 h-16 mx-auto bg-solar-yellow text-solar-blue font-bold text-2xl rounded-full flex items-center justify-center mb-6 shadow-md relative z-10">
                {s.step}
              </div>
              <h3 className="text-lg font-bold mb-2">{s.title}</h3>
              <p className="text-gray-600 text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA Band */}
      <section className="bg-solar-yellow py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-solar-blue mb-4">Ready to Eliminate Your Electric Bill?</h2>
          <p className="text-solar-dark/80 text-xl mb-8 max-w-2xl mx-auto">
            Join the solar revolution today. Contact us for a no-obligation quote and see how much you can save.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <Button to="/contact" className="bg-solar-blue text-white hover:bg-blue-800">
              Get My Free Quote
            </Button>
            <a href="tel:+18133601644" className="text-solar-blue font-bold text-lg hover:underline flex items-center gap-2">
              <Phone className="w-5 h-5" /> Call (813) 360-1644
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;