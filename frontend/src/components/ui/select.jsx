// client/src/components/ui/select.jsx
import React from 'react';
import { Input } from './button'; // Reusing the Input styling base

const Select = React.forwardRef(({ className, options, placeholder, ...props }, ref) => {
  return (
    <select
      ref={ref}
      // Reusing the base styles from the Input component for visual consistency
      className={`appearance-none bg-white pr-8 ${className || ''} flex h-10 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-text-dark focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent`}
      {...props}
    >
      {placeholder && <option value="" disabled>{placeholder}</option>}
      {options && options.map((option) => (
        <option 
          key={option.value} 
          value={option.value}
        >
          {option.label}
        </option>
      ))}
    </select>
  );
});

Select.displayName = "Select";

export { Select };