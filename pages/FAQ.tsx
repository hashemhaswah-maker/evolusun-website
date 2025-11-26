import React, { useState } from 'react';
import Section from '../components/Section';
import Button from '../components/Button';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200 last:border-0">
      <button
        className="w-full py-6 flex justify-between items-center text-left focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-lg font-semibold text-gray-900 pr-8">{question}</span>
        {isOpen ? (
          <ChevronUp className="w-6 h-6 text-solar-orange shrink-0" />
        ) : (
          <ChevronDown className="w-6 h-6 text-gray-400 shrink-0" />
        )}
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100 pb-6' : 'max-h-0 opacity-0'
        }`}
      >
        <p className="text-gray-600 leading-relaxed">{answer}</p>
      </div>
    </div>
  );
};

const FAQ: React.FC = () => {
  const faqs = [
    {
      question: "How much money can I really save with solar?",
      answer: "Savings depend on your current energy usage, the size of your system, and local utility rates. However, many of our Saint Petersburg customers see their electric bills drop significantly—sometimes to near zero—immediately after activation. Over the lifespan of the system (25+ years), this often amounts to tens of thousands of dollars in savings."
    },
    {
      question: "Do you help with financing or tax incentives?",
      answer: "Absolutely. We are experts in the Federal Solar Investment Tax Credit (ITC) and local Florida incentives. We also offer various financing options, including $0 down plans, to make going solar accessible for almost every budget."
    },
    {
      question: "What happens during a hurricane or power outage?",
      answer: "Standard grid-tied solar systems will shut down during an outage for safety reasons. However, if you opt for a battery backup integration, your essential home circuits can stay powered even when the grid goes down. We can design a system that includes battery storage for energy resilience."
    },
    {
      question: "How long does the installation take?",
      answer: "Once permits are approved, the actual physical installation on your roof typically takes just 1 to 2 days. Our team works efficiently to minimize disruption to your daily routine."
    },
    {
      question: "Will solar panels damage my roof?",
      answer: "No, when installed correctly by professionals like EvoluSun, solar panels do not damage your roof. In fact, they can protect the portion of the roof they cover from UV wear and tear. We use industry-standard racking systems that are water-tight and secure."
    },
    {
      question: "What kind of maintenance is required?",
      answer: "Solar systems are very low maintenance. Rain usually keeps the panels clean enough for good performance. We recommend an occasional check-up or professional cleaning if you live in a particularly dusty area, which we offer as part of our maintenance services."
    }
  ];

  return (
    <>
      <div className="bg-gray-50 py-20">
        <div className="container mx-auto px-4 text-center">
          <HelpCircle className="w-16 h-16 text-solar-orange mx-auto mb-6" />
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-gray-600">Answers to common questions about switching to solar.</p>
        </div>
      </div>

      <Section>
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          {faqs.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">Have a question not listed here?</p>
          <Button to="/contact" variant="primary">Contact Our Team</Button>
        </div>
      </Section>
    </>
  );
};

export default FAQ;