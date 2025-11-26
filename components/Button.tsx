import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface ButtonProps {
  children: React.ReactNode;
  to?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'white';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  icon?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  to, 
  onClick, 
  variant = 'primary', 
  className = '', 
  type = 'button',
  icon = false
}) => {
  const baseStyles = "inline-flex items-center justify-center px-6 py-3 text-base font-semibold transition-all duration-300 rounded-full shadow-sm hover:shadow-md active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const variants = {
    primary: "bg-solar-yellow text-solar-blue hover:bg-yellow-400 focus:ring-solar-yellow",
    secondary: "bg-solar-orange text-white hover:bg-orange-600 focus:ring-solar-orange",
    outline: "border-2 border-solar-blue text-solar-blue hover:bg-solar-blue hover:text-white focus:ring-solar-blue",
    white: "bg-white text-solar-blue hover:bg-gray-100 focus:ring-white"
  };

  const content = (
    <>
      {children}
      {icon && <ArrowRight className="ml-2 w-4 h-4" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={`${baseStyles} ${variants[variant]} ${className}`}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={`${baseStyles} ${variants[variant]} ${className}`}>
      {content}
    </button>
  );
};

export default Button;