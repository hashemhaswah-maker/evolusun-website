import React from 'react';
import Section from '../components/Section';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const reviews = [
    {
      id: 1,
      name: "Michael P.",
      location: "Saint Petersburg",
      text: "Top notch customer service! They walked me through every step of the process and answered all my questions. The team was willing to go the extra mile to make sure I was comfortable with the switch.",
      rating: 5
    },
    {
      id: 2,
      name: "Sarah J.",
      location: "Tampa Bay",
      text: "The installation was incredibly quick and efficient. I was worried about the disruption, but the team was knowledgeable, professional, and done faster than I expected. My roof looks great!",
      rating: 5
    },
    {
      id: 3,
      name: "Robert D.",
      location: "Clearwater",
      text: "Professional work and strong follow-up. Even after the installation, they checked in to make sure the app was working and I understood how to track my production. Highly recommend.",
      rating: 5
    },
    {
      id: 4,
      name: "Jennifer M.",
      location: "Saint Petersburg",
      text: "I love seeing my electric meter spin backwards! EvoluSun made the financial side easy to understand. Best investment I've made for my home.",
      rating: 5
    },
    {
      id: 5,
      name: "David K.",
      location: "Largo",
      text: "Honest and transparent. Other companies tried to oversell me on panels I didn't need. EvoluSun designed a system that was perfect for my actual usage.",
      rating: 5
    },
    {
      id: 6,
      name: "Amanda L.",
      location: "Pinellas Park",
      text: "Great experience from start to finish. The addition of the smart home security features was a huge bonus for us. Now our home is green and secure.",
      rating: 5
    }
  ];

  return (
    <>
      <div className="bg-solar-yellow py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-solar-blue mb-6">Customer Stories</h1>
          <p className="text-xl text-solar-dark/80 max-w-2xl mx-auto">
            Don't just take our word for it. Here is what your neighbors are saying about their experience with EvoluSun Energy.
          </p>
        </div>
      </div>

      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 flex flex-col h-full">
              <div className="flex text-solar-yellow mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <div className="mb-6 flex-grow">
                <Quote className="w-8 h-8 text-solar-blue/20 mb-2" />
                <p className="text-gray-600 italic leading-relaxed">"{review.text}"</p>
              </div>
              <div className="border-t border-gray-100 pt-4 mt-auto">
                <p className="font-bold text-gray-900">{review.name}</p>
                <p className="text-sm text-gray-500">{review.location}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
};

export default Testimonials;