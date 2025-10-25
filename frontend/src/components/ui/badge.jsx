// client/src/components/ui/badge.jsx
import React from 'react';

const Badge = ({ className, variant, ...props }) => {
  const baseClasses = "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none";

  const variantClasses = {
    default: "border-transparent bg-gray-500 text-white hover:bg-gray-500/80",
    primary: "border-transparent bg-primary-blue text-white hover:bg-primary-blue/80",
    success: "border-transparent bg-primary-green text-white hover:bg-primary-green/80",
    warning: "border-transparent bg-accent-orange text-white hover:bg-accent-orange/80", // Good for "Pending" or "In Progress"
    outline: "text-text-dark",
    // Example from screenshot (Grade A)
    gradeA: "bg-green-100 text-primary-green border-primary-green", 
  };

  const finalClass = `${baseClasses} ${variantClasses[variant] || variantClasses.default} ${className || ''}`;

  return (
    <div className={finalClass} {...props}>
      {props.children}
    </div>
  );
};

export { Badge };