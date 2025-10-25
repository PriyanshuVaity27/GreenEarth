// client/src/components/ui/button.jsx
// Simplified abstraction for a Shadcn-style button component using Tailwind classes.

import React from 'react';

const Button = React.forwardRef(({ className, variant, size, ...props }, ref) => {
    let baseStyles = "inline-flex items-center justify-center rounded-lg text-sm font-medium transition-colors focus-visible:outline-none disabled:opacity-50 disabled:pointer-events-none";

    let variantStyles = {
        // Corresponds to Add Client/Lead (Primary Blue)
        default: "bg-primary-blue text-white hover:bg-primary-blue/90", 
        // Corresponds to Export (Green)
        success: "bg-primary-green text-white hover:bg-primary-green/90", 
        // Corresponds to Import (Orange/Yellow)
        warning: "bg-accent-orange text-white hover:bg-accent-orange/90", 
        // Used for table actions
        ghost: "hover:bg-gray-100 text-text-dark", 
        // Used for Delete (Red)
        destructive: "bg-red-600 text-white hover:bg-red-700",
    };

    let sizeStyles = {
        default: "h-10 px-4 py-2",
        sm: "h-8 px-3 text-xs",
        lg: "h-11 px-8",
        icon: "h-10 w-10",
    };

    const finalClass = `${baseStyles} ${variantStyles[variant] || variantStyles.default} ${sizeStyles[size] || sizeStyles.default} ${className || ''}`;

    return <button className={finalClass} ref={ref} {...props} />;
});

Button.displayName = "Button";
// Also export a simple Input component
const Input = React.forwardRef(({ className, ...props }, ref) => {
    return (
        <input 
            className={`flex h-10 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-text-dark file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent ${className || ''}`}
            ref={ref}
            {...props}
        />
    );
});
Input.displayName = "Input";

export { Button, Input };